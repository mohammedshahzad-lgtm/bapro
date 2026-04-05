"use client";

import { useState } from "react";
import { validateContactForm } from "@/lib/validation";

interface ContactFormProps {
  variant?: "dark" | "light";
  heading?: string;
  showCalendly?: boolean;
}

export default function ContactForm({
  variant = "dark",
  heading = "Let's discuss your needs",
  showCalendly = true,
}: ContactFormProps) {
  const isDark = variant === "dark";
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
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

  const inputBase = isDark
    ? "h-12 w-full px-4 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-lg text-white placeholder:text-[rgba(255,255,255,0.5)] text-base focus:border-[var(--color-accent)] focus:outline-none"
    : "h-12 w-full px-4 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] text-base focus:border-[var(--color-accent)] focus:outline-none";

  const labelClass = isDark
    ? "block text-sm font-medium text-[rgba(255,255,255,0.7)] mb-1.5"
    : "block text-sm font-medium text-[var(--color-text-muted)] mb-1.5";

  if (submitted) {
    return (
      <section className={`py-20 ${isDark ? "bg-[var(--color-section-dark)]" : ""}`}>
        <div className="mx-auto max-w-[640px] px-6 md:px-8 lg:px-10 text-center" aria-live="polite">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-[var(--color-accent)] flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3 className={`font-serif text-2xl font-bold mb-4 ${isDark ? "text-white" : "text-[var(--color-primary)]"}`}>
            Message sent
          </h3>
          <p className={isDark ? "text-[rgba(255,255,255,0.7)]" : "text-[var(--color-text-muted)]"}>
            Thanks for reaching out. We&apos;ll get back to you within one business day.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-20 ${isDark ? "bg-[var(--color-section-dark)]" : ""}`}>
      <div className="mx-auto max-w-[640px] px-6 md:px-8 lg:px-10">
        <h2
          className={`font-serif text-2xl md:text-[32px] font-bold text-center mb-10 ${
            isDark ? "text-white" : "text-[var(--color-primary)]"
          }`}
        >
          {heading}
        </h2>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="cf-name" className={labelClass}>
                Name *
              </label>
              <input
                id="cf-name"
                type="text"
                required
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "cf-name-err" : undefined}
                className={`${inputBase} ${errors.name ? (isDark ? "border-red-400" : "border-[var(--color-error)]") : ""}`}
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && (
                <p id="cf-name-err" className="mt-1 text-[13px] text-[var(--color-error)]">{errors.name}</p>
              )}
            </div>
            <div>
              <label htmlFor="cf-email" className={labelClass}>
                Email *
              </label>
              <input
                id="cf-email"
                type="email"
                required
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "cf-email-err" : undefined}
                className={`${inputBase} ${errors.email ? (isDark ? "border-red-400" : "border-[var(--color-error)]") : ""}`}
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && (
                <p id="cf-email-err" className="mt-1 text-[13px] text-[var(--color-error)]">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="cf-company" className={labelClass}>
              Company
            </label>
            <input
              id="cf-company"
              type="text"
              className={inputBase}
              placeholder="Your company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </div>

          <div>
            <label htmlFor="cf-message" className={labelClass}>
              How can we help? *
            </label>
            <textarea
              id="cf-message"
              required
              aria-required="true"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "cf-message-err" : undefined}
              className={`${inputBase} h-[120px] pt-3 resize-y`}
              placeholder="Tell us about your challenge"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && (
              <p id="cf-message-err" className="mt-1 text-[13px] text-[var(--color-error)]">{errors.message}</p>
            )}
          </div>

          {submitError && (
            <p className="text-[13px] text-[var(--color-error)]" role="alert">{submitError}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 bg-[var(--color-accent)] text-white font-semibold text-base rounded-lg hover:bg-[var(--color-accent-hover)] active:scale-[0.98] transition-all duration-200 focus:outline-2 focus:outline-[var(--color-accent)] focus:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>

        {showCalendly && (
          <p className={`text-center mt-6 text-sm ${isDark ? "text-[rgba(255,255,255,0.6)]" : "text-[var(--color-text-muted)]"}`}>
            Or schedule a call directly:{" "}
            <a href="#" className="text-[var(--color-accent)] underline">
              Book via Calendly
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
