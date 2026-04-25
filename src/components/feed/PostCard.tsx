'use client'

import { useState } from 'react'
import { awardPost } from '@/lib/db/credits'
import type { PostWithAuthor } from '@/lib/db/types'

const CREDIT_TIERS = [1, 5, 10, 25, 100] as const
type CreditTier = typeof CREDIT_TIERS[number]

interface PostCardProps {
  post: PostWithAuthor
  currentUserId: string
  variant: 'snap' | 'card'
}

function formatTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h`
  return `${Math.floor(hrs / 24)}d`
}

export default function PostCard({ post, currentUserId, variant }: PostCardProps) {
  const [popoverOpen, setPopoverOpen] = useState(false)
  const [giving, setGiving] = useState(false)
  const [burst, setBurst] = useState(false)
  const [localCredits, setLocalCredits] = useState(post.total_credits_received)

  const author = post.author
  const displayName = author.display_name ?? author.username
  const isOwnPost = post.author_id === currentUserId

  async function handleGive(amount: CreditTier) {
    if (giving) return
    setGiving(true)
    try {
      await awardPost(currentUserId, post.id, amount)
      setLocalCredits((c) => c + amount)
      setBurst(true)
      setTimeout(() => setBurst(false), 600)
    } catch {
      // insufficient credits or own post — silently close
    } finally {
      setGiving(false)
      setPopoverOpen(false)
    }
  }

  const isSnap = variant === 'snap'

  return (
    <article
      className={
        isSnap
          ? 'flex h-full flex-col items-center justify-center'
          : 'border-b border-slate-800 px-4 py-5'
      }
    >
      <div className={isSnap ? 'w-full max-w-xl px-6' : 'w-full'}>
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <div className="h-9 w-9 flex-shrink-0 rounded-full bg-slate-700 flex items-center justify-center text-sm font-semibold text-white">
            {displayName[0].toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{displayName}</p>
            <p className="text-xs text-slate-500">@{author.username} · {formatTime(post.created_at)}</p>
          </div>
        </div>

        {/* Body */}
        <p className={`text-white leading-relaxed mb-4 ${isSnap ? 'text-base' : 'text-sm'}`}>
          {post.content}
        </p>

        {/* Footer */}
        <div className="flex items-center gap-5 text-slate-500 text-xs">
          <button className="hover:text-slate-300 transition-colors">↩ Reply</button>
          <button className="hover:text-slate-300 transition-colors">↻ Repost</button>

          {/* Give credits */}
          <div className="relative">
            {burst && <span className="coin-burst">◎</span>}
            <button
              disabled={isOwnPost}
              onClick={() => setPopoverOpen((o) => !o)}
              className="flex items-center gap-1.5 text-amber-500 hover:text-amber-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <span>◎</span>
              <span>{localCredits}</span>
            </button>

            {popoverOpen && (
              <div className="absolute bottom-full left-0 mb-2 rounded-lg border border-slate-700 bg-slate-900 p-2 shadow-xl z-10">
                <p className="text-xs text-slate-500 mb-2 px-1">Give credits</p>
                <div className="flex gap-1.5">
                  {CREDIT_TIERS.map((tier) => (
                    <button
                      key={tier}
                      disabled={giving}
                      onClick={() => handleGive(tier)}
                      className="rounded-md bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-amber-400 hover:bg-amber-500 hover:text-white transition-colors disabled:opacity-50"
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
