-- Users
CREATE TABLE users (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username        text UNIQUE NOT NULL,
  display_name    text,
  avatar_url      text,
  bio             text,
  email               text UNIQUE NOT NULL,
  credit_balance      int NOT NULL DEFAULT 100 CHECK (credit_balance >= 0),
  lifetime_earned     int NOT NULL DEFAULT 0   CHECK (lifetime_earned >= 0),
  last_credit_refresh timestamptz NOT NULL DEFAULT now(),
  created_at          timestamptz NOT NULL DEFAULT now()
);

-- Social graph
CREATE TABLE follows (
  follower_id   uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  following_id  uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (follower_id, following_id),
  CHECK (follower_id != following_id)
);

-- Posts (text only)
CREATE TABLE posts (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id              uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content                text NOT NULL,
  total_credits_received int NOT NULL DEFAULT 0,
  created_at             timestamptz NOT NULL DEFAULT now()
);

-- DMs (messages must be defined before credit_transactions due to FK)
CREATE TABLE conversations (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_a uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  participant_b uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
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

-- Credit ledger (append-only, source of truth for all credit movements)
CREATE TYPE credit_transaction_type AS ENUM ('post_award', 'dm_award', 'daily_reset');

CREATE TABLE credit_transactions (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id     uuid REFERENCES users(id) ON DELETE SET NULL, -- NULL for system daily_reset
  receiver_id   uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  amount        int NOT NULL CHECK (amount > 0),
  type          credit_transaction_type NOT NULL,
  post_id       uuid REFERENCES posts(id) ON DELETE SET NULL,
  message_id    uuid REFERENCES messages(id) ON DELETE SET NULL,
  created_at    timestamptz NOT NULL DEFAULT now(),

  CHECK (sender_id IS NULL OR sender_id != receiver_id),
  CHECK (
    (type = 'post_award'  AND post_id    IS NOT NULL AND message_id IS NULL) OR
    (type = 'dm_award'    AND message_id IS NOT NULL AND post_id    IS NULL) OR
    (type = 'daily_reset' AND post_id    IS NULL     AND message_id IS NULL)
  )
);

-- Keep conversations.updated_at current when new messages arrive
CREATE OR REPLACE FUNCTION touch_conversation()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE conversations SET updated_at = now() WHERE id = NEW.conversation_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER messages_touch_conversation
AFTER INSERT ON messages
FOR EACH ROW EXECUTE FUNCTION touch_conversation();

-- Indexes
CREATE INDEX ON posts(author_id, created_at DESC);
CREATE INDEX ON follows(following_id);
CREATE INDEX ON credit_transactions(receiver_id, created_at DESC);
CREATE INDEX ON credit_transactions(sender_id, created_at DESC);
CREATE INDEX ON messages(conversation_id, created_at ASC);
CREATE INDEX ON conversations(participant_a);
CREATE INDEX ON conversations(participant_b);