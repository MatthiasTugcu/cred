import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy — cred.",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-1 justify-center px-6 py-20">
      <article className="w-full max-w-2xl">

        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: April 2026</p>

        <div className="mt-10 space-y-6 text-sm leading-7 text-slate-400">

          <Section title="What we collect">
            When you create an account we collect your email address, username, and password
            (stored as a hash). When you use the platform we collect the content you post, messages
            you send, credits you give and receive, and accounts you follow.
          </Section>

          <Section title="How we use it">
            We use your data to operate the platform — showing your posts in feeds, delivering
            messages, maintaining your credit balance and reputation score. We do not sell your
            data to third parties. We do not use your content to train machine learning models.
          </Section>

          <Section title="Cookies and local storage">
            We use cookies and local storage strictly to keep you logged in and to store
            preferences. We do not use tracking cookies or third-party analytics.
          </Section>

          <Section title="Data storage">
            Your data is stored on Supabase infrastructure. Data is retained for as long as your
            account is active. On account deletion, your posts and messages are removed within
            30 days. Credit transaction records may be retained for up to 90 days for integrity
            auditing.
          </Section>

          <Section title="Sharing">
            Your username, posts, and reputation score are public. Your email address, direct
            messages, and transaction history are private and never shared with other users.
            We may disclose information if required by law.
          </Section>

          <Section title="Your rights">
            You can request a copy of your data, correct inaccurate information, or delete your
            account at any time from your account settings. For data requests contact
            privacy@cred.app.
          </Section>

          <Section title="Changes">
            We will notify you of material changes to this policy via email or an in-app notice
            before the changes take effect.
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