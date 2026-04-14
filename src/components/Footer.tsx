"use client";

import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[var(--color-section-dark)] text-white" role="contentinfo">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10 pt-20 pb-10">
        {/* Logo */}
        <Link href="/" className="inline-block mb-12" aria-label="BA Pro home">
          <span className="font-serif text-2xl font-bold text-white">
            BA<span className="text-[#2B7A78]"> Pro</span>
          </span>
        </Link>

        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[3fr_2fr_2fr_2fr] gap-10 mb-12">
          {/* Services */}
          <div>
            <h3 className="text-sm uppercase tracking-[1.5px] font-semibold text-white mb-5">Services</h3>
            <ul className="space-y-3">
              {[
                { href: "/services/requirements-engineering", label: "Requirements Engineering" },
                { href: "/services/process-optimisation", label: "Process Optimisation" },
                { href: "/services/stakeholder-alignment", label: "Stakeholder Alignment" },
                { href: "/services/digital-transformation", label: "Digital Transformation" },
                { href: "/services/ba-practice-building", label: "BA Practice Building" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-[rgba(255,255,255,0.7)] hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm uppercase tracking-[1.5px] font-semibold text-white mb-5">Company</h3>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About" },
                { href: "/insights", label: "Insights" },
                { href: "/work", label: "Work" },
                { href: "#", label: "Careers (Coming Soon)" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-[rgba(255,255,255,0.7)] hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm uppercase tracking-[1.5px] font-semibold text-white mb-5">Connect</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@baproconsulting.com"
                  className="text-[15px] text-[rgba(255,255,255,0.7)] hover:text-white transition-colors duration-200"
                >
                  hello@baproconsulting.com
                </a>
              </li>
              <li>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] text-[rgba(255,255,255,0.7)] hover:text-white transition-colors duration-200"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[15px] text-[rgba(255,255,255,0.7)] hover:text-white transition-colors duration-200"
                >
                  Schedule a Call
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm uppercase tracking-[1.5px] font-semibold text-white mb-5">Legal</h3>
            <ul className="space-y-3">
              {[
                { href: "/privacy", label: "Privacy" },
                { href: "/terms", label: "Terms" },
                { href: "/cookies", label: "Cookies" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[15px] text-[rgba(255,255,255,0.7)] hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mb-12">
          {subscribed ? (
            <p className="text-sm text-[rgba(255,255,255,0.7)]" aria-live="polite">
              Thanks for subscribing! We&apos;ll be in touch.
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex max-w-md">
              <label htmlFor="footer-email" className="sr-only">Email address</label>
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-12 px-4 bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.2)] rounded-l-lg text-white placeholder:text-[rgba(255,255,255,0.5)] text-base focus:border-[#2B7A78] focus:outline-none"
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

        {/* Bottom bar */}
        <div className="border-t border-[rgba(255,255,255,0.1)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[rgba(255,255,255,0.5)]">
            &copy; 2026 BA Pro. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["IIBA", "CBAP", "BCS", "SAFe"].map((badge) => (
              <span
                key={badge}
                className="text-xs font-medium text-[rgba(255,255,255,0.4)] border border-[rgba(255,255,255,0.15)] rounded px-2 py-1"
                title={`${badge} Certified`}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
