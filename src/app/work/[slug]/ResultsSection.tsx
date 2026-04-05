"use client";

import { useScrollReveal, useCounterAnimation } from "@/lib/hooks";

interface Result {
  value: string;
  label: string;
}

function ResultCard({ result, revealed }: { result: Result; revealed: boolean }) {
  // Try to extract a numeric value for counter animation
  const numericMatch = result.value.match(/(\d+)/);
  const numericValue = numericMatch ? parseInt(numericMatch[1], 10) : 0;
  const prefix = result.value.substring(0, result.value.indexOf(numericMatch?.[0] || ""));
  const suffix = result.value.substring(
    result.value.indexOf(numericMatch?.[0] || "") + (numericMatch?.[0]?.length || 0)
  );
  const count = useCounterAnimation(numericValue, 1500, revealed);

  return (
    <div className="bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl p-8 text-center">
      <div className="font-serif text-4xl font-bold text-[var(--color-accent)] mb-2">
        {prefix}{count}{suffix}
      </div>
      <div className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
        {result.label}
      </div>
    </div>
  );
}

export default function ResultsSection({
  results,
  qualitativeOutcome,
}: {
  results: Result[];
  qualitativeOutcome: string;
}) {
  const { ref, revealed } = useScrollReveal();

  return (
    <section ref={ref} className="bg-[var(--color-bg-secondary)] py-20">
      <div className="mx-auto max-w-[900px] px-6 md:px-8 lg:px-10">
        <h2 className="font-serif text-[28px] font-bold text-[var(--color-primary)] mb-10 text-center">
          Results
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {results.map((r) => (
            <ResultCard key={r.label} result={r} revealed={revealed} />
          ))}
        </div>
        <p className="text-[17px] text-[var(--color-text-primary)] leading-[1.7] text-center max-w-[720px] mx-auto">
          {qualitativeOutcome}
        </p>
      </div>
    </section>
  );
}
