"use client";

import { useScrollReveal } from "@/lib/hooks";

export default function FounderStory() {
  const { ref, revealed } = useScrollReveal();

  return (
    <section ref={ref} className="bg-[var(--color-bg-primary)] py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Founder photo placeholder */}
          <div className={`slide-in-left ${revealed ? "revealed" : ""}`}>
            <div className="aspect-[3/4] bg-gradient-to-br from-[var(--color-accent-light)] to-[var(--color-bg-secondary)] rounded-xl flex items-center justify-center border border-[var(--color-border)]">
              <svg className="w-24 h-24 text-[var(--color-accent)] opacity-20" viewBox="0 0 48 48" fill="currentColor">
                <circle cx="24" cy="18" r="8" opacity="0.5" />
                <path d="M10 42c0-8 6-14 14-14s14 6 14 14" opacity="0.3" />
              </svg>
            </div>
          </div>

          {/* Story */}
          <div className={`slide-in-right ${revealed ? "revealed" : ""}`}>
            <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-[var(--color-primary)] mb-6">
              Our Story
            </h2>
            <div className="space-y-5 text-base text-[var(--color-text-primary)] leading-[1.7]">
              <p>
                BA Pro was founded by Alexandra Hartley after 15 years of watching projects fail for preventable reasons. Not because of bad developers or insufficient budgets, but because nobody had done the analysis work properly.
              </p>
              <p>
                The pattern was always the same: unclear requirements, misaligned stakeholders, poorly understood processes, and teams building the wrong thing with impressive efficiency. The technical work was often excellent. The analysis work was almost always the weak link.
              </p>
              <p>
                BA Pro exists to fix that. We&apos;re a specialist consultancy focused exclusively on the analysis side of delivery. We don&apos;t write code. We don&apos;t manage projects. We do the thinking work that makes sure the right things get built, for the right reasons, the first time.
              </p>
              <p>
                Since founding in 2014, we&apos;ve worked with startups, scale-ups, FTSE 250 companies, and government agencies. Every engagement has one thing in common: we leave our clients more capable than we found them.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
