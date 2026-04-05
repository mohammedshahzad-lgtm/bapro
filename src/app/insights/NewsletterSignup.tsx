"use client";

import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="bg-[var(--color-section-dark)] py-20">
      <div className="mx-auto max-w-[600px] px-6 md:px-8 lg:px-10 text-center">
        <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-white mb-4">
          Stay sharp.
        </h2>
        <p className="text-base text-[rgba(255,255,255,0.7)] mb-8">
          Get BA Pro insights delivered to your inbox. No spam, no fluff -- just actionable analysis.
        </p>

        {subscribed ? (
          <p className="text-base text-[rgba(255,255,255,0.7)]" aria-live="polite">
            You&apos;re subscribed. Welcome aboard.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex max-w-[500px] mx-auto">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-12 px-4 bg-white border-0 rounded-l-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] text-base focus:outline-none"
            />
            <button
              type="submit"
              className="h-12 px-6 bg-[#2B7A78] text-white font-semibold text-sm rounded-r-lg hover:bg-[#1F5F5D] transition-colors duration-200"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
