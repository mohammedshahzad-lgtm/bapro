import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "BA Pro cookie policy. How we use cookies and similar technologies on our website.",
};

export default function CookiesPage() {
  return (
    <section className="bg-[var(--color-bg-primary)] pt-[120px] pb-24">
      <div className="mx-auto max-w-[800px] px-6 md:px-8 lg:px-10">
        <h1 className="font-serif text-[36px] md:text-[44px] font-bold text-[var(--color-primary)] mb-8">
          Cookie Policy
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mb-8">
          Last updated: April 2026
        </p>

        <div className="space-y-8 text-base text-[var(--color-text-primary)] leading-[1.8]">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              1. What Are Cookies
            </h2>
            <p>
              Cookies are small text files stored on your device when you visit a website.
              They help websites remember your preferences and improve your browsing
              experience.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              2. How We Use Cookies
            </h2>
            <p className="mb-3">We use the following types of cookies:</p>
            <ul className="list-disc list-inside space-y-2 text-[var(--color-text-muted)]">
              <li>
                <strong className="text-[var(--color-text-primary)]">Essential cookies:</strong>{" "}
                Required for the website to function properly (e.g., theme preference stored in localStorage)
              </li>
              <li>
                <strong className="text-[var(--color-text-primary)]">Analytics cookies:</strong>{" "}
                Help us understand how visitors interact with our website (anonymised data only)
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              3. Managing Cookies
            </h2>
            <p>
              You can control and manage cookies through your browser settings. Please note
              that disabling certain cookies may affect the functionality of our website,
              including theme preferences.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              4. Third-Party Cookies
            </h2>
            <p>
              We do not currently use third-party advertising cookies. If we integrate
              third-party services in the future, this policy will be updated accordingly.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              5. Contact
            </h2>
            <p>
              If you have questions about our use of cookies, please contact us at{" "}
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
