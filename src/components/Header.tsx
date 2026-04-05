"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useBodyScrollLock } from "@/lib/hooks";
import { services } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useBodyScrollLock(mobileOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--color-header-bg)] backdrop-blur-[12px] shadow-sm"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center" aria-label="BA Pro home">
          <span className="font-serif text-2xl font-bold text-[var(--color-primary)]">
            BA<span className="text-[var(--color-accent)]"> Pro</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {/* Services dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <Link
              href="/services"
              className="text-base font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-200"
            >
              Services
            </Link>
            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg shadow-lg p-4 opacity-100 transition-opacity duration-200">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="block px-3 py-2 text-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-bg-secondary)] rounded-md transition-colors duration-150"
                  >
                    {s.title}
                  </Link>
                ))}
                <hr className="my-2 border-[var(--color-border)]" />
                <Link
                  href="/services"
                  className="block px-3 py-2 text-sm font-medium text-[var(--color-accent)]"
                >
                  View All Services
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/work"
            className="text-base font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-200"
          >
            Work
          </Link>
          <Link
            href="/insights"
            className="text-base font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-200"
          >
            Insights
          </Link>
          <Link
            href="/about"
            className="text-base font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors duration-200"
          >
            About
          </Link>

          <ThemeToggle />

          <Link
            href="/contact"
            className="inline-flex items-center h-10 px-6 text-sm font-semibold text-white bg-[var(--color-accent)] rounded-full hover:bg-[var(--color-accent-hover)] hover:scale-[1.02] hover:shadow-[0_4px_16px_rgba(43,122,120,0.3)] active:scale-[0.98] transition-all duration-200 focus:outline-2 focus:outline-[var(--color-accent)] focus:outline-offset-2"
          >
            Let&apos;s Talk
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden w-11 h-11 flex items-center justify-center"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F1B2D] flex flex-col items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="absolute top-4 left-6">
            <ThemeToggle variant="dark" />
          </div>
          <button
            className="absolute top-4 right-6 w-11 h-11 flex items-center justify-center text-white"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <nav className="flex flex-col items-center gap-8" aria-label="Mobile navigation">
            {[
              { href: "/services", label: "Services" },
              { href: "/work", label: "Work" },
              { href: "/insights", label: "Insights" },
              { href: "/about", label: "About" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-bold text-white hover:text-[var(--color-accent)] transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="absolute bottom-8 left-6 right-6">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center py-4 text-base font-semibold text-white bg-[var(--color-accent)] rounded-full hover:bg-[var(--color-accent-hover)] transition-colors duration-200"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
