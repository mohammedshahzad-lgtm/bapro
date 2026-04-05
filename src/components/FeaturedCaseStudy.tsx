"use client";

import Link from "next/link";
import { useScrollReveal } from "@/lib/hooks";
import type { CaseStudy } from "@/lib/data";

interface FeaturedCaseStudyProps {
  caseStudy: CaseStudy;
}

export default function FeaturedCaseStudy({ caseStudy }: FeaturedCaseStudyProps) {
  const { ref, revealed } = useScrollReveal();

  return (
    <section ref={ref} className="bg-[var(--color-bg-secondary)] py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className={`slide-in-left ${revealed ? "revealed" : ""}`}>
            <div className="aspect-[4/3] bg-gradient-to-br from-[var(--color-accent-light)] to-[var(--color-bg-secondary)] rounded-xl flex items-center justify-center border border-[var(--color-border)]">
              <svg className="w-24 h-24 text-[var(--color-accent)] opacity-20" viewBox="0 0 48 48" fill="currentColor">
                <rect x="4" y="8" width="40" height="32" rx="4" opacity="0.3" />
                <circle cx="16" cy="20" r="4" />
                <path d="M4 36l12-12 8 8 8-12 12 16H4z" />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className={`slide-in-right ${revealed ? "revealed" : ""}`}>
            <span className="text-xs uppercase tracking-[2px] font-semibold text-[var(--color-accent)] mb-4 block">
              Featured Case Study
            </span>
            <h2 className="font-serif text-[24px] md:text-[32px] font-bold text-[var(--color-primary)] mb-5 leading-snug">
              {caseStudy.title}
            </h2>
            <p className="text-base text-[var(--color-text-muted)] leading-[1.7] mb-6">
              {caseStudy.summary}
            </p>
            <div className="space-y-3 mb-6">
              {caseStudy.results.map((r) => (
                <div
                  key={r.label}
                  className="text-[15px] font-medium text-[var(--color-primary)] border-l-[3px] border-[var(--color-accent)] pl-4"
                >
                  {r.value} {r.label.toLowerCase()}
                </div>
              ))}
            </div>
            <Link
              href={`/work/${caseStudy.slug}`}
              className="ghost-link inline-flex items-center gap-2 text-base font-medium text-[var(--color-accent)] hover:underline"
            >
              Read Case Study
              <svg className="arrow-icon w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
