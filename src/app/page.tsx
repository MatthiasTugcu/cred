import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#080808]">

      {/* grain */}
      <div className="grain pointer-events-none fixed inset-0" />

      {/* ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 48%, rgba(212,168,83,0.07) 0%, transparent 70%)",
        }}
      />

      <main className="relative z-10 flex flex-col items-center px-6 text-center">

        {/* decorative rule */}
        <div className="animate-fade-up mb-10 flex items-center gap-5 opacity-0" style={{ animationDelay: "0ms" }}>
          <span className="block h-px w-16 bg-[#d4a853] opacity-30" />
          <span className="font-display text-[0.65rem] uppercase tracking-[0.35em] text-[#d4a853] opacity-50">
            est. 2026
          </span>
          <span className="block h-px w-16 bg-[#d4a853] opacity-30" />
        </div>

        {/* title */}
        <h1
          className="animate-fade-up font-display select-none text-[clamp(5.5rem,22vw,15rem)] font-light leading-none tracking-[-0.025em] text-[#f0ebe0] opacity-0"
          style={{ animationDelay: "80ms" }}
        >
          cred<span className="text-[#d4a853]">.</span>
        </h1>

        {/* tagline */}
        <p
          className="animate-fade-up mt-6 font-display text-[clamp(0.85rem,2vw,1.1rem)] font-light italic tracking-[0.2em] text-[#4a4642] opacity-0"
          style={{ animationDelay: "200ms" }}
        >
          earn it. spend it. flex it.
        </p>

        {/* description */}
        <p
          className="animate-fade-up mt-5 max-w-[26rem] font-display text-[clamp(0.9rem,1.8vw,1.05rem)] font-light leading-relaxed text-[#2e2b28] opacity-0"
          style={{ animationDelay: "300ms" }}
        >
          A social platform where reputation is currency.
          <br />
          100 credits, every day. Yours to give.
        </p>

        {/* buttons */}
        <div
          className="animate-fade-up mt-12 flex flex-wrap items-center justify-center gap-4 opacity-0"
          style={{ animationDelay: "420ms" }}
        >
          <Link
            href="/signup"
            className="font-display group relative h-12 overflow-hidden rounded-none border border-[#d4a853] bg-[#d4a853] px-10 text-[0.85rem] font-medium uppercase tracking-[0.2em] text-[#080808] transition-all duration-300 hover:bg-transparent hover:text-[#d4a853] flex items-center"
          >
            Sign up
          </Link>
          <Link
            href="/login"
            className="font-display h-12 rounded-none border border-[#d4a853] border-opacity-25 px-10 text-[0.85rem] font-light uppercase tracking-[0.2em] text-[#d4a853] text-opacity-50 transition-all duration-300 hover:border-opacity-100 hover:text-opacity-100 flex items-center"
            style={{ borderColor: "rgba(212,168,83,0.25)", color: "rgba(212,168,83,0.5)" }}
            onMouseEnter={undefined}
          >
            Log in
          </Link>
        </div>

        {/* bottom rule */}
        <div
          className="animate-fade-up mt-16 flex items-center gap-5 opacity-0"
          style={{ animationDelay: "540ms" }}
        >
          <span className="block h-px w-16 bg-[#d4a853] opacity-20" />
          <span className="font-display text-[0.6rem] uppercase tracking-[0.3em] text-[#2a2724]">
            reputation is everything
          </span>
          <span className="block h-px w-16 bg-[#d4a853] opacity-20" />
        </div>
      </main>
    </div>
  );
}