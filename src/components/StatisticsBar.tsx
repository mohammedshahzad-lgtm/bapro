"use client";

import { useScrollReveal, useCounterAnimation } from "@/lib/hooks";
import type { Stat } from "@/lib/data";

function StatItem({ stat, revealed }: { stat: Stat; revealed: boolean }) {
  const count = useCounterAnimation(stat.value, 1500, revealed);

  return (
    <div className="text-center relative">
      <div className="font-serif text-5xl md:text-[48px] font-bold text-[var(--color-accent)] mb-2">
        {stat.prefix}
        {count}
        {stat.suffix}
      </div>
      <div className="text-sm font-medium uppercase tracking-[1px] text-[rgba(255,255,255,0.7)]">
        {stat.label}
      </div>
    </div>
  );
}

interface StatisticsBarProps {
  stats: Stat[];
}

export default function StatisticsBar({ stats }: StatisticsBarProps) {
  const { ref, revealed } = useScrollReveal();

  return (
    <section ref={ref} className="bg-[var(--color-section-dark)] py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <div key={stat.label} className="relative">
              <StatItem stat={stat} revealed={revealed} />
              {/* Divider between items on desktop */}
              {i < stats.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-[rgba(255,255,255,0.1)]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
