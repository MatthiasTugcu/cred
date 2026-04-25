import Link from 'next/link'
import type { User } from '@/lib/db/types'

interface LeftRailProps {
  user: User
}

const NAV_ITEMS = [
  { label: 'Feed', href: '/feed', active: true },
  { label: 'Notifications', href: '/notifications', active: false },
  { label: 'Messages', href: '/messages', active: false },
  { label: 'Profile', href: '/profile', active: false },
]

export default function LeftRail({ user }: LeftRailProps) {
  const balance = user.credit_balance
  const maxBalance = 100
  const pct = Math.min(balance / maxBalance, 1)
  const r = 20
  const circumference = 2 * Math.PI * r
  const dashOffset = circumference * (1 - pct)

  const displayName = user.display_name ?? user.username

  return (
    <aside className="hidden lg:flex w-60 flex-shrink-0 flex-col border-r border-slate-800 px-4 py-6">
      {/* Wordmark */}
      <Link href="/" className="mb-8 text-xl font-semibold tracking-tight text-white">
        cred<span className="text-amber-500">.</span>
      </Link>

      {/* Balance ring */}
      <div className="mb-6 flex flex-col items-center gap-2">
        <div className="relative h-14 w-14">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r={r} fill="none" stroke="#1e293b" strokeWidth="4" />
            <circle
              cx="24"
              cy="24"
              r={r}
              fill="none"
              stroke="#f59e0b"
              strokeWidth="4"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-amber-400">
            {balance}
          </span>
        </div>
        <p className="text-xs text-slate-500">credits left today</p>
      </div>

      {/* Compose */}
      <button
        disabled
        className="mb-6 w-full rounded-lg bg-slate-800 py-2 text-sm font-semibold text-slate-500 cursor-not-allowed"
      >
        + Compose
      </button>

      {/* Nav */}
      <nav className="flex flex-col gap-1 flex-1">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              item.active
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Profile footer */}
      <div className="flex items-center gap-2.5 border-t border-slate-800 pt-4">
        <div className="h-8 w-8 flex-shrink-0 rounded-full bg-slate-700 flex items-center justify-center text-xs font-semibold text-white">
          {displayName[0].toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-white">{displayName}</p>
          <p className="truncate text-xs text-slate-500">@{user.username}</p>
        </div>
      </div>
    </aside>
  )
}
