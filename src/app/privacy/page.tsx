import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "BA Pro privacy policy. How we collect, use, and protect your personal data.",
};

export default function PrivacyPage() {
  return (
    <section className="bg-[var(--color-bg-primary)] pt-[120px] pb-24">
      <div className="mx-auto max-w-[800px] px-6 md:px-8 lg:px-10">
        <h1 className="font-serif text-[36px] md:text-[44px] font-bold text-[var(--color-primary)] mb-8">
          Privacy Policy
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mb-8">
          Last updated: April 2026
        </p>

        <div className="space-y-8 text-base text-[var(--color-text-primary)] leading-[1.8]">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              1. Introduction
            </h2>
            <p>
              BA Pro (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, disclose, and safeguard your
              information when you visit our website or engage with our services.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              2. Information We Collect
            </h2>
            <p className="mb-3">We may collect the following types of information:</p>
            <ul className="list-disc list-inside space-y-2 text-[var(--color-text-muted)]">
              <li>Personal identification information (name, email address, company name)</li>
              <li>Contact form submissions and correspondence</li>
              <li>Usage data and analytics (anonymised)</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              3. How We Use Your Information
            </h2>
            <p>
              We use the information we collect to respond to your enquiries, provide our
              consulting services, improve our website, and communicate relevant updates.
              We will never sell your personal data to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              4. Data Retention
            </h2>
            <p>
              We retain your personal data only for as long as necessary to fulfil the
              purposes outlined in this policy, unless a longer retention period is required
              by law.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              5. Your Rights
            </h2>
            <p>
              Under applicable data protection laws (including GDPR), you have the right to
              access, rectify, or delete your personal data. To exercise these rights,
              please contact us at{" "}
              <a href="mailto:hello@baproconsulting.com" className="text-[var(--color-accent)] hover:underline">
                hello@baproconsulting.com
              </a>.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              6. Contact
            </h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at{" "}
              <a href="mailto:hello@baproconsulting.com" className="text-[var(--color-accent)] hover:underline">
                hello@baproconsulting.com
              </a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
