# Feed Page Design

**Date:** 2026-04-25  
**Branch:** create-models

---

## Overview

Auth-gated feed page at `/feed`. Desktop shows one post at a time via CSS snap scroll with full sidebar layout. Mobile shows a standard scrolling card feed with sticky tab header.

---

## Architecture

### Route

`app/feed/page.tsx` — server component.

1. Calls `supabase.auth.getUser()`.
2. If no session → `redirect('/login')`.
3. Fetches first 20 "For you" posts via `lib/db/posts.ts` with author join.
4. Renders `<FeedClient initialPosts={posts} userId={user.id} />`.

### File Structure

```
app/feed/
  page.tsx

components/feed/
  FeedClient.tsx      — client component, owns tab state + scroll container
  PostCard.tsx        — single post card, shared across breakpoints
  LeftRail.tsx        — logo, balance ring, compose button, nav links, profile footer
  RightSidebar.tsx    — trending topics, suggested users
```

---

## Components

### FeedClient

- Client component (`"use client"`).
- State: `activeTab: "foryou" | "following"`, `posts: Post[]`.
- On mount: uses `initialPosts` for "For you".
- On tab switch to "Following": fetches following posts client-side from `lib/db/posts.ts`.
- Desktop layout: 3-column CSS grid — `LeftRail` | snap scroll column | `RightSidebar`.
- Mobile layout: single column, normal scroll, `LeftRail` and `RightSidebar` hidden.

### PostCard

Single component used in both layouts. Receives `post`, `currentUserId`, `onGiveCredits`.

Sections:
- **Header**: avatar, username, timestamp.
- **Body**: post text content.
- **Footer**: Reply · Repost · Give Credits (coin icon, gold accent).
- **Give Credits popover**: tiers 1 / 5 / 10 / 25 / 100 credits. Calls `lib/db/credits.ts` on select. Triggers coin burst CSS animation on confirm.

Desktop rendering: `h-screen flex flex-col justify-center` — post centered vertically within its snap section.  
Mobile rendering: natural height card with border/divider.

### LeftRail

Fixed-width left column (`w-64`), `hidden lg:flex`.

Contains:
- Wordmark: "cred." with coin dot accent.
- Balance ring: circular progress showing credits remaining (static placeholder, wired to real balance in a future iteration).
- Compose button: navigates to compose flow (no-op for now, `cursor-not-allowed`).
- Nav items: Feed (active), Notifications, Messages, Profile.
- Profile footer: avatar + username.

### RightSidebar

Fixed-width right column (`w-72`), `hidden lg:flex`.

Contains:
- Trending topics list (hardcoded for now, 5 topics).
- Suggested users to follow (3 users, static).

---

## Desktop Snap Scroll

```
Post column:
  overflow-y: scroll
  scroll-snap-type: y mandatory
  height: 100vh

Each PostCard wrapper:
  scroll-snap-align: start
  height: 100vh
  flex-shrink: 0
```

Progress indicator: thin bar at top of post column, fills proportionally to current post index. Updates on scroll via `IntersectionObserver` — no scroll event listener.

Keyboard navigation: ↑ / ↓ arrow keys scroll to prev/next snap section.

---

## Mobile Layout

- Sticky header: "cred." wordmark + balance pill (coin icon + number) + tab switcher (For you / Following).
- Posts render as natural-height cards, separated by dividers.
- No sidebars.

---

## Data Flow

- **Posts shape**: from `lib/db/types.ts` — `Post` with joined `author` (username, avatar_url, lifetime_earned).
- **Credits**: `lib/db/credits.ts` — `giveCredits(fromUserId, toUserId, postId, amount)`.
- **Following posts**: `lib/db/posts.ts` — `getFollowingFeed(userId, limit)`.
- **Pagination**: out of scope. 20 posts max per tab.

---

## Auth

- Server-side redirect — no flash of unauthenticated content.
- `lib/supabase.ts` singleton used in `page.tsx`.

---

## Styling

- Tailwind v4, dark theme matching existing auth pages (`bg-[#0f172a]`, `text-white`).
- Gold accent (`#f59e0b`) for coin/credits elements — matches reference design.
- Geist Sans (already loaded in root layout).
- Coin burst: CSS keyframe animation, added to `globals.css`.

---

## Out of Scope

- Infinite scroll / pagination.
- Real-time updates (Supabase Realtime).
- Compose flow.
- Notifications / Messages pages.
- Balance ring wired to live data.
