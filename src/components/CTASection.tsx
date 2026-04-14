"use client";

import Link from "next/link";
import { useScrollReveal } from "@/lib/hooks";

interface CTASectionProps {
  headline?: string;
  buttonLabel?: string;
  buttonHref?: string;
  showEmail?: boolean;
}

export default function CTASection({
  headline = "Ready to build the right thing, the first time?",
  buttonLabel = "Schedule a Discovery Call",
  buttonHref = "/contact",
  showEmail = true,
}: CTASectionProps) {
  const { ref, revealed } = useScrollReveal();

  return (
    <section ref={ref} className="bg-[var(--color-bg-secondary)] py-24">
      <div className={`mx-auto max-w-[700px] px-6 md:px-8 lg:px-10 text-center fade-up ${revealed ? "revealed" : ""}`}>
        <h2 className="font-serif text-[28px] md:text-[36px] font-bold text-[var(--color-primary)] mb-8">
          {headline}
        </h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={buttonHref}
            className="inline-flex items-center justify-center h-14 px-8 text-base font-semibold text-white bg-[var(--color-accent)] rounded-full hover:bg-[var(--color-accent-hover)] hover:scale-[1.02] hover:shadow-[0_4px_16px_rgba(43,122,120,0.3)] active:scale-[0.98] transition-all duration-200 focus:outline-2 focus:outline-[var(--color-accent)] focus:outline-offset-2"
          >
            {buttonLabel}
          </Link>
          {showEmail && (
            <span className="text-base text-[var(--color-text-muted)]">
              or email{" "}
              <a
                href="mailto:hello@baproconsulting.com"
                className="text-[var(--color-accent)] underline"
              >
                hello@baproconsulting.com
              </a>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
