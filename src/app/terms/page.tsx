import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms — cred.",
};

export default function TermsPage() {
  return (
    <div className="flex flex-1 justify-center px-6 py-20">
      <article className="w-full max-w-2xl">

        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: April 2026</p>

        <div className="mt-10 space-y-6 text-sm leading-7 text-slate-400">

          <Section title="1. Acceptance">
            By creating an account or using cred. you agree to these terms. If you do not agree,
            do not use the platform.
          </Section>

          <Section title="2. Accounts">
            You must be at least 13 years old to use cred. You are responsible for maintaining the
            security of your account and for all activity that occurs under it. Provide accurate
            information when registering. One account per person.
          </Section>

          <Section title="3. Credits">
            Credits are a virtual currency with no monetary value and cannot be exchanged for cash
            or transferred outside the platform. Daily credit allocations expire at midnight and do
            not roll over. Cred. reserves the right to adjust credit amounts at any time.
          </Section>

          <Section title="4. Content">
            You retain ownership of content you post. By posting, you grant cred. a non-exclusive
            licence to display that content on the platform. You agree not to post content that is
            illegal, harmful, harassing, or in violation of any third-party rights.
          </Section>

          <Section title="5. Prohibited conduct">
            You may not use cred. to spam, harass, impersonate others, manipulate the credit
            system through coordinated abuse, scrape or automate interactions, or violate any
            applicable law.
          </Section>

          <Section title="6. Termination">
            We may suspend or terminate your account at any time for violations of these terms or
            for any conduct we determine to be harmful to the platform or its users.
          </Section>

          <Section title="7. Disclaimers">
            Cred. is provided as-is without warranties of any kind. We are not liable for any
            damages arising from your use of the platform.
          </Section>

          <Section title="8. Changes">
            We may update these terms at any time. Continued use of the platform after changes
            constitutes acceptance of the updated terms.
          </Section>

          <Section title="9. Contact">
            Questions about these terms can be sent to legal@cred.app.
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