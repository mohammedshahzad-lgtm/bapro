"use client";

import { useScrollReveal, useStaggerDelay } from "@/lib/hooks";

interface Capability {
  title: string;
  description: string;
}

export default function SubCapabilitiesGrid({
  capabilities,
}: {
  capabilities: Capability[];
}) {
  const { ref, revealed } = useScrollReveal();
  const getDelay = useStaggerDelay(80);

  return (
    <section ref={ref} className="bg-[var(--color-bg-secondary)] py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-[var(--color-primary)] mb-10">
          What This Includes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => (
            <div
              key={cap.title}
              className={`bg-[var(--color-bg-primary)] p-7 rounded-lg border border-[var(--color-border)] stagger-child ${
                revealed ? "revealed" : ""
              }`}
              style={getDelay(i)}
            >
              <div className="w-8 h-8 mb-4 text-[var(--color-accent)]">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
                  <path d="M16 4l12 8v12l-12 8-12-8V12z" opacity="0.3" />
                  <circle cx="16" cy="16" r="4" />
                </svg>
              </div>
              <h3 className="text-[17px] font-semibold text-[var(--color-primary)] mb-2">
                {cap.title}
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
