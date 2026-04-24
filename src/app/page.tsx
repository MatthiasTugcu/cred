import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080e1a] px-6">

      {/* ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 48%, rgba(59,130,246,0.08) 0%, transparent 70%)",
        }}
      />

      <main className="relative z-10 flex flex-col items-center text-center">

        <h1
          className="animate-fade-up select-none text-[clamp(5rem,20vw,12rem)] font-semibold leading-none tracking-[-0.03em] text-white opacity-0"
          style={{ animationDelay: "0ms" }}
        >
          cred<span className="text-[#3b82f6]">.</span>
        </h1>

        <p
          className="animate-fade-up mt-4 text-sm italic tracking-[0.18em] text-slate-500 opacity-0"
          style={{ animationDelay: "120ms" }}
        >
          earn it. spend it. flex it.
        </p>

        <div
          className="animate-fade-up my-8 h-px w-16 bg-[#3b82f6] opacity-20 opacity-0"
          style={{ animationDelay: "220ms" }}
        />

        <p
          className="animate-fade-up max-w-xs text-sm leading-relaxed text-slate-400 opacity-0"
          style={{ animationDelay: "280ms" }}
        >
          A social platform where reputation is currency.
          <br />
          100 credits a day — yours to give.
        </p>

        <div
          className="animate-fade-up mt-8 flex gap-3 opacity-0"
          style={{ animationDelay: "380ms" }}
        >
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