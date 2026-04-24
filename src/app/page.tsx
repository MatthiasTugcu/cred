import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0f172a] px-6">
      <main className="flex flex-col items-center text-center">

        <h1 className="animate-fade-up text-[clamp(4rem,18vw,10rem)] font-bold leading-none tracking-tight text-white opacity-0">
          cred<span className="text-[#3b82f6]">.</span>
        </h1>

        <p className="animate-fade-up mt-4 text-base text-slate-400 opacity-0" style={{ animationDelay: "120ms" }}>
          A social platform where reputation is currency.
          <br />
          100 credits a day — yours to give.
        </p>

        <div className="animate-fade-up mt-8 flex gap-3 opacity-0" style={{ animationDelay: "240ms" }}>
          <Link
            href="/signup"
            className="rounded-lg bg-[#3b82f6] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563eb]"
          >
            Sign up
          </Link>
          <Link
            href="/login"
            className="rounded-lg border border-slate-700 px-6 py-2.5 text-sm font-semibold text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
          >
            Log in
          </Link>
        </div>

      </main>
    </div>
  );
}