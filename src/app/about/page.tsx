import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — cred.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-1 justify-center px-6 py-20">
      <article className="w-full max-w-2xl">

        <h1 className="text-3xl font-semibold tracking-tight text-white">
          About <span className="text-[#3b82f6]">cred.</span>
        </h1>

        <p className="mt-2 text-sm text-slate-500">What this is and why it exists</p>

        <div className="mt-10 space-y-6 text-sm leading-7 text-slate-400">

          <Section title="The idea">
            Social media runs on likes — a zero-cost signal that has been inflated to meaninglessness.
            Cred replaces likes with a real currency. Every user receives 100 credits each day.
            Spending them on a post or a message costs something, which means it means something.
          </Section>

          <Section title="How it works">
            When you see a post or a message you value, you award it credits directly — any amount up to
            your current balance. The creator receives those credits, both as spendable balance and as
            permanent reputation. Your daily allocation resets at midnight. Unspent credits expire.
            Earned credits accumulate as your lifetime score, which never decreases regardless of how
            you spend.
          </Section>

          <Section title="Reputation">
            Your lifetime earned total is your reputation on cred. It cannot be bought, only given by
            others. It reflects the value people have assigned to your words over time — a more honest
            signal than a follower count or a like tally.
          </Section>

          <Section title="The name">
            Cred. As in credibility. As in credit. The period is intentional — a full stop, a statement.
          </Section>

        </div>
      </article>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#3b82f6]">
        {title}
      </h2>
      <p>{children}</p>
    </div>
  );
}