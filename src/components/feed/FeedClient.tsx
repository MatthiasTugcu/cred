'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { getForYouFeed, getFollowingFeed } from '@/lib/db/posts'
import { getUserById } from '@/lib/db/users'
import type { PostWithAuthor } from '@/lib/db/types'
import type { User } from '@/lib/db/types'
import PostCard from './PostCard'
import LeftRail from './LeftRail'
import RightSidebar from './RightSidebar'

type Tab = 'foryou' | 'following'

export default function FeedClient() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [posts, setPosts] = useState<PostWithAuthor[]>([])
  const [tab, setTab] = useState<Tab>('foryou')
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const snapContainerRef = useRef<HTMLDivElement>(null)
  const postRefs = useRef<(HTMLDivElement | null)[]>([])

  // Auth check + initial data load
  useEffect(() => {
    async function init() {
      const { data: { user: authUser } } = await supabase.auth.getUser()
      if (!authUser) {
        router.push('/login')
        return
      }
      const [profile, initialPosts] = await Promise.all([
        getUserById(authUser.id),
        getForYouFeed(20),
      ])
      if (!profile) {
        router.push('/login')
        return
      }
      setUser(profile)
      setPosts(initialPosts)
      setLoading(false)
    }
    init()
  }, [router])

  // Tab switch
  const switchTab = useCallback(async (next: Tab) => {
    if (next === tab) return
    setTab(next)
    setCurrentIndex(0)
    if (next === 'foryou') {
      setPosts(await getForYouFeed(20))
    } else {
      if (!user) return
      setPosts(await getFollowingFeed(user.id, 20))
    }
  }, [tab, user])

  // IntersectionObserver for snap progress
  useEffect(() => {
    if (!snapContainerRef.current || posts.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            const idx = postRefs.current.indexOf(entry.target as HTMLDivElement)
            if (idx !== -1) setCurrentIndex(idx)
          }
        }
      },
      { root: snapContainerRef.current, threshold: 0.5 }
    )
    const refs = postRefs.current
    refs.forEach((el) => { if (el) observer.observe(el) })
    return () => { refs.forEach((el) => { if (el) observer.unobserve(el) }) }
  }, [posts])

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-sm text-slate-500">Loading…</p>
      </div>
    )
  }

  if (!user) return null

  const progressPct = posts.length > 1 ? (currentIndex / (posts.length - 1)) * 100 : 0

  return (
    <div className="flex flex-1 overflow-hidden h-screen">
      {/* Left Rail — desktop only */}
      <LeftRail user={user} />

      {/* Center column */}
      <div className="flex flex-1 flex-col overflow-hidden min-h-0">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-[#0f172a]/90 px-4 py-3 backdrop-blur">
          <span className="text-base font-semibold text-white">
            cred<span className="text-amber-500">.</span>
          </span>
          <div className="flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-amber-400">
            <span>◎</span>
            <span>{user.credit_balance}</span>
          </div>
        </header>

        {/* Tabs */}
        <div className="flex border-b border-slate-800 bg-[#0f172a]">
          {(['foryou', 'following'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => switchTab(t)}
              className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                tab === t
                  ? 'border-b-2 border-blue-500 text-white'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {t === 'foryou' ? 'For you' : 'Following'}
            </button>
          ))}
        </div>

        {/* Desktop snap scroll progress bar */}
        <div className="hidden lg:block h-0.5 bg-slate-800">
          <div
            className="h-full bg-blue-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Desktop: snap scroll */}
        <div
          ref={snapContainerRef}
          className="hidden lg:block flex-1 overflow-y-scroll snap-y snap-mandatory"
          style={{ scrollbarWidth: 'none' as const }}
        >
          {posts.map((post, i) => (
            <div
              key={post.id}
              ref={(el) => { postRefs.current[i] = el }}
              className="h-screen snap-start flex-shrink-0"
            >
              <PostCard post={post} currentUserId={user.id} variant="snap" />
            </div>
          ))}
          {posts.length === 0 && (
            <div className="h-screen flex items-center justify-center">
              <p className="text-sm text-slate-500">
                {tab === 'following' ? 'Follow someone to see their posts.' : 'No posts yet.'}
              </p>
            </div>
          )}
        </div>

        {/* Mobile: normal scroll */}
        <div className="lg:hidden flex-1 overflow-y-auto">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} currentUserId={user.id} variant="card" />
          ))}
          {posts.length === 0 && (
            <div className="flex h-48 items-center justify-center">
              <p className="text-sm text-slate-500">
                {tab === 'following' ? 'Follow someone to see their posts.' : 'No posts yet.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar — desktop only */}
      <RightSidebar />
    </div>
  )
}
