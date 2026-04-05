"use client";

import { useScrollReveal, useStaggerDelay } from "@/lib/hooks";

interface Value {
  title: string;
  description: string;
}

export default function ValuesGrid({ values }: { values: Value[] }) {
  const { ref, revealed } = useScrollReveal();
  const getDelay = useStaggerDelay(100);

  return (
    <section ref={ref} className="bg-[var(--color-bg-secondary)] py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <h2 className="font-serif text-[28px] md:text-[40px] font-bold text-[var(--color-primary)] mb-12">
          What We Believe
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, i) => {
            // Highlight the preferred word (the one before "over")
            const parts = value.title.split(" over ");
            return (
              <div
                key={value.title}
                className={`bg-[var(--color-bg-primary)] p-10 rounded-xl stagger-child ${
                  revealed ? "revealed" : ""
                }`}
                style={getDelay(i)}
              >
                <h3 className="font-serif text-2xl font-bold text-[var(--color-primary)] mb-4">
                  <span className="text-[var(--color-accent)]">{parts[0]}</span>
                  {parts.length > 1 && <span> over {parts[1]}</span>}
                </h3>
                <p className="text-[15px] text-[var(--color-text-muted)] leading-relaxed">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
