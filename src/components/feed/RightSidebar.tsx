const TRENDING = [
  { tag: '#credibility', posts: '2.4k posts' },
  { tag: '#reputation', posts: '1.8k posts' },
  { tag: '#creatoreconomy', posts: '1.2k posts' },
  { tag: '#web3social', posts: '980 posts' },
  { tag: '#buildinpublic', posts: '740 posts' },
]

const SUGGESTED = [
  { username: 'alexchen', displayName: 'Alex Chen', initial: 'A' },
  { username: 'marialopez', displayName: 'Maria Lopez', initial: 'M' },
  { username: 'devhipster', displayName: 'Dev Hipster', initial: 'D' },
]

export default function RightSidebar() {
  return (
    <aside className="hidden lg:flex w-72 flex-shrink-0 flex-col border-l border-slate-800 px-4 py-6 gap-8">
      {/* Trending */}
      <div>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Trending
        </h2>
        <ul className="flex flex-col gap-2.5">
          {TRENDING.map((t) => (
            <li key={t.tag}>
              <p className="text-sm font-semibold text-white">{t.tag}</p>
              <p className="text-xs text-slate-500">{t.posts}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Suggested */}
      <div>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Who to follow
        </h2>
        <ul className="flex flex-col gap-3">
          {SUGGESTED.map((u) => (
            <li key={u.username} className="flex items-center gap-2.5">
              <div className="h-8 w-8 flex-shrink-0 rounded-full bg-slate-700 flex items-center justify-center text-xs font-semibold text-white">
                {u.initial}
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-semibold text-white">{u.displayName}</p>
                <p className="truncate text-xs text-slate-500">@{u.username}</p>
              </div>
              <button className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors">
                Follow
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
