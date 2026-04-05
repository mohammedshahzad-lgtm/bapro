"use client";

import { useScrollReveal, useStaggerDelay } from "@/lib/hooks";
import { processSteps } from "@/lib/data";

export default function ProcessSteps() {
  const { ref, revealed } = useScrollReveal();
  const getDelay = useStaggerDelay(200);

  return (
    <section ref={ref} className="bg-[var(--color-bg-primary)] py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <h2 className="font-serif text-[28px] md:text-[40px] font-bold text-[var(--color-primary)]">
          How We Work
        </h2>
        <p className="mt-4 text-lg text-[var(--color-text-muted)] max-w-[600px] mb-16">
          A structured approach that creates clarity, builds momentum, and delivers lasting results.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 relative">
          {/* Connecting line (desktop only) */}
          <div
            className="hidden lg:block absolute top-[28px] left-[12.5%] right-[12.5%] h-[2px] border-t-2 border-dashed border-[var(--color-border)]"
            aria-hidden="true"
          />

          {processSteps.map((step, i) => (
            <div
              key={step.number}
              className={`relative stagger-child ${revealed ? "revealed" : ""}`}
              style={getDelay(i)}
            >
              <div className="font-serif text-[56px] font-bold text-[var(--color-accent)] opacity-30 mb-4 relative z-10 bg-[var(--color-bg-primary)] inline-block pr-2">
                {step.number}
              </div>
              <h3 className="text-[20px] font-semibold text-[var(--color-primary)] mb-3">
                {step.title}
              </h3>
              <p className="text-[15px] text-[var(--color-text-muted)] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
