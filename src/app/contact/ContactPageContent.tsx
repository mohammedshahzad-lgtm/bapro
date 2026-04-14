"use client";

import { useState } from "react";
import { validateContactForm } from "@/lib/validation";

export default function ContactPageContent() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");
    const errs = validateContactForm(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        if (data?.errors) {
          setErrors(data.errors);
        } else {
          setSubmitError("Something went wrong. Please try again.");
        }
        return;
      }

      setSubmitted(true);
    } catch {
      setSubmitError("Unable to send message. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="bg-[var(--color-bg-primary)] pt-[120px] pb-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Left: Info */}
            <div>
              <h1 className="font-serif text-[36px] md:text-[44px] font-bold text-[var(--color-primary)] mb-6 hero-fade-up" style={{ animationDelay: "200ms" }}>
                Let&apos;s Talk
              </h1>
              <p className="text-[17px] text-[var(--color-text-primary)] leading-[1.7] mb-8 hero-fade-up" style={{ animationDelay: "400ms" }}>
                Whether you have a specific challenge or just want to explore how better business analysis can help your team -- we&apos;d love to hear from you.
              </p>

              <div className="space-y-5 text-[15px] text-[var(--color-text-muted)] hero-fade-up" style={{ animationDelay: "600ms" }}>
                <div>
                  <a href="mailto:hello@baproconsulting.com" className="hover:text-[var(--color-accent)] transition-colors">
                    hello@baproconsulting.com
                  </a>
                </div>
                <div>+44 xxx xxx xxxx</div>
                <div>London, UK</div>
                <div className="pt-2">
                  <a
                    href="#"
                    className="text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors"
                    aria-label="BA Pro LinkedIn"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              {submitted ? (
                <div className="text-center py-16" aria-live="polite">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--color-accent)] flex items-center justify-center">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
                    Message sent
                  </h3>
                  <p className="text-[var(--color-text-muted)]">
                    Thanks for reaching out. We&apos;ll get back to you within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--color-text-muted)] mb-1.5">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "contact-name-err" : undefined}
                      className={`h-12 w-full px-4 bg-[var(--color-bg-secondary)] border rounded-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] text-base focus:border-[var(--color-accent)] focus:outline-none ${errors.name ? "border-[var(--color-error)]" : "border-[var(--color-border)]"}`}
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    {errors.name && <p id="contact-name-err" className="mt-1 text-[13px] text-[var(--color-error)]">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--color-text-muted)] mb-1.5">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "contact-email-err" : undefined}
                      className={`h-12 w-full px-4 bg-[var(--color-bg-secondary)] border rounded-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] text-base focus:border-[var(--color-accent)] focus:outline-none ${errors.email ? "border-[var(--color-error)]" : "border-[var(--color-border)]"}`}
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    {errors.email && <p id="contact-email-err" className="mt-1 text-[13px] text-[var(--color-error)]">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-company" className="block text-sm font-medium text-[var(--color-text-muted)] mb-1.5">
                      Company
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      className="h-12 w-full px-4 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] text-base focus:border-[var(--color-accent)] focus:outline-none"
                      placeholder="Your company"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-[var(--color-text-muted)] mb-1.5">
                      How can we help? *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "contact-message-err" : undefined}
                      className={`h-[160px] w-full px-4 pt-3 bg-[var(--color-bg-secondary)] border rounded-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] text-base focus:border-[var(--color-accent)] focus:outline-none resize-y ${errors.message ? "border-[var(--color-error)]" : "border-[var(--color-border)]"}`}
                      placeholder="Tell us about your challenge"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                    {errors.message && <p id="contact-message-err" className="mt-1 text-[13px] text-[var(--color-error)]">{errors.message}</p>}
                  </div>

                  {submitError && (
                    <p className="text-[13px] text-[var(--color-error)]" role="alert">{submitError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full h-[52px] bg-[var(--color-accent)] text-white font-semibold text-base rounded-lg hover:bg-[var(--color-accent-hover)] active:scale-[0.98] transition-all duration-200 focus:outline-2 focus:outline-[var(--color-accent)] focus:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Calendly section */}
      <section className="bg-[var(--color-bg-secondary)] py-20">
        <div className="mx-auto max-w-[800px] px-6 md:px-8 lg:px-10 text-center">
          <h2 className="font-serif text-[28px] font-bold text-[var(--color-primary)] mb-4">
            Prefer to schedule directly?
          </h2>
          <p className="text-base text-[var(--color-text-muted)] mb-8">
            Book a 30-minute discovery call at a time that suits you.
          </p>
          <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl min-h-[300px] flex items-center justify-center">
            <p className="text-[var(--color-text-muted)]">
              Calendly widget placeholder -- loads on scroll into view in production
            </p>
          </div>
        </div>
      </section>

      {/* Reassurance */}
      <section className="bg-[var(--color-bg-primary)] py-12">
        <div className="mx-auto max-w-[700px] px-6 md:px-8 lg:px-10 text-center">
          <p className="text-lg italic text-[var(--color-text-muted)]">
            No sales pitch. Just a conversation about whether we can help.
          </p>
        </div>
      </section>
    </>
  );
}
