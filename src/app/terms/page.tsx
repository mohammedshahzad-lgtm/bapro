import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "BA Pro terms of service. The terms and conditions governing use of our website and services.",
};

export default function TermsPage() {
  return (
    <section className="bg-[var(--color-bg-primary)] pt-[120px] pb-24">
      <div className="mx-auto max-w-[800px] px-6 md:px-8 lg:px-10">
        <h1 className="font-serif text-[36px] md:text-[44px] font-bold text-[var(--color-primary)] mb-8">
          Terms of Service
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] mb-8">
          Last updated: April 2026
        </p>

        <div className="space-y-8 text-base text-[var(--color-text-primary)] leading-[1.8]">
          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              1. Agreement to Terms
            </h2>
            <p>
              By accessing or using the BA Pro website and services, you agree to be bound
              by these Terms of Service. If you do not agree to these terms, please do not
              use our website or services.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              2. Services
            </h2>
            <p>
              BA Pro provides business analysis consulting services including requirements
              engineering, process optimisation, stakeholder alignment, digital
              transformation advisory, and BA practice building. Specific service terms
              are outlined in individual engagement agreements.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              3. Intellectual Property
            </h2>
            <p>
              All content on this website, including text, graphics, logos, and design
              elements, is the property of BA Pro and is protected by applicable
              intellectual property laws. You may not reproduce, distribute, or create
              derivative works without our prior written consent.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              4. Limitation of Liability
            </h2>
            <p>
              BA Pro shall not be liable for any indirect, incidental, special, or
              consequential damages arising from your use of our website or services.
              Our total liability shall not exceed the fees paid for the specific
              services giving rise to the claim.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              5. Governing Law
            </h2>
            <p>
              These terms shall be governed by and construed in accordance with the laws
              of England and Wales. Any disputes shall be subject to the exclusive
              jurisdiction of the courts of England and Wales.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
              6. Contact
            </h2>
            <p>
              For questions about these Terms, please contact us at{" "}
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
