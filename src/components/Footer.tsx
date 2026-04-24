import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 px-6 py-6">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 sm:flex-row">

        <span className="text-sm font-semibold tracking-tight text-white">
          cred<span className="text-[#3b82f6]">.</span>
        </span>

        <nav className="flex gap-6 text-xs text-slate-500">
          <Link href="/about" className="transition-colors hover:text-slate-300">About</Link>
          <Link href="/terms" className="transition-colors hover:text-slate-300">Terms</Link>
          <Link href="/privacy" className="transition-colors hover:text-slate-300">Privacy</Link>
        </nav>

        <p className="text-xs text-slate-600">
          &copy; {new Date().getFullYear()} cred.
        </p>

      </div>
    </footer>
  );
}