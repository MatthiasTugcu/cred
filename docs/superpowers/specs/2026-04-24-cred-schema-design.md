# Cred — Database Schema Design

**Date:** 2026-04-24
**Stack:** Next.js 16, Supabase (PostgreSQL)

## Overview

A Twitter-like platform where likes are replaced by a credit currency. Users receive 100 credits daily to award creators via posts or DMs. Credits are both spendable and build permanent reputation.

## Credit System Rules

- Every user starts each day with 100 credits in their `credit_balance`
- Credits can be awarded to any post or individual DM message
- Awarding a post/message: sender's `credit_balance` decreases, receiver's `credit_balance` increases, receiver's `lifetime_earned` increases
- At midnight: `credit_balance` resets to 100 for all users (unspent credits vanish)
- `lifetime_earned` never decreases — it is the permanent reputation score
- Earned credits received during the day are spendable before midnight reset

## Schema

### Users & Social Graph

```sql
CREATE TABLE users (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username        text UNIQUE NOT NULL,
  display_name    text,
  avatar_url      text,
  bio             text,
  credit_balance  int NOT NULL DEFAULT 100 CHECK (credit_balance >= 0),
  lifetime_earned int NOT NULL DEFAULT 0   CHECK (lifetime_earned >= 0),
  created_at      timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE follows (
  follower_id   uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  following_id  uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (follower_id, following_id),
  CHECK (follower_id != following_id)
);
```

### Posts

```sql
CREATE TABLE posts (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id              uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content                text NOT NULL,
  total_credits_received int NOT NULL DEFAULT 0,
  created_at             timestamptz NOT NULL DEFAULT now()
);
```

`total_credits_received` is a denormalized cache for fast feed rendering. The ledger is the source of truth.

### DMs

```sql
CREATE TABLE conversations (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_a uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  participant_b uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at    timestamptz NOT NULL DEFAULT now(),
  UNIQUE (LEAST(participant_a::text, participant_b::text), GREATEST(participant_a::text, participant_b::text))
);

CREATE TABLE messages (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id        uuid NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id              uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content                text NOT NULL,
  total_credits_received int NOT NULL DEFAULT 0,
  created_at             timestamptz NOT NULL DEFAULT now()
);
```

The `LEAST/GREATEST` constraint ensures one conversation row per user pair regardless of who initiates.

### Credit Ledger

`messages` must be defined before `credit_transactions` due to the FK reference.

```sql
CREATE TYPE credit_transaction_type AS ENUM ('post_award', 'dm_award', 'daily_reset');

CREATE TABLE credit_transactions (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id     uuid REFERENCES users(id) ON DELETE SET NULL, -- NULL for daily_reset (system)
  receiver_id   uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount        int NOT NULL CHECK (amount > 0),
  type          credit_transaction_type NOT NULL,
  post_id       uuid REFERENCES posts(id) ON DELETE SET NULL,    -- set when type = post_award
  message_id    uuid REFERENCES messages(id) ON DELETE SET NULL, -- set when type = dm_award
  created_at    timestamptz NOT NULL DEFAULT now(),

  -- sender_id must differ from receiver_id for non-system transactions
  CHECK (sender_id IS NULL OR sender_id != receiver_id),
  -- post_id and message_id are mutually exclusive
  CHECK (
    (type = 'post_award'  AND post_id    IS NOT NULL AND message_id IS NULL) OR
    (type = 'dm_award'    AND message_id IS NOT NULL AND post_id    IS NULL) OR
    (type = 'daily_reset' AND post_id    IS NULL     AND message_id IS NULL)
  )
);
```

Every credit movement is an immutable row. `sender_id` is NULL for system-issued daily resets.

## Key Invariants

1. A user cannot award themselves (enforce at app layer + DB check constraint)
2. A user cannot spend more than their current `credit_balance` (enforce in transaction)
3. `lifetime_earned` only ever increases — never decremented by any operation
4. Daily reset is a system operation: inserts a `daily_reset` transaction row per user, sets `credit_balance = 100`

## Recommended Indexes

```sql
CREATE INDEX ON posts(author_id, created_at DESC);
CREATE INDEX ON follows(following_id);
CREATE INDEX ON credit_transactions(receiver_id, created_at DESC);
CREATE INDEX ON credit_transactions(sender_id, created_at DESC);
CREATE INDEX ON messages(conversation_id, created_at ASC);
CREATE INDEX ON conversations(participant_a);
CREATE INDEX ON conversations(participant_b);
```