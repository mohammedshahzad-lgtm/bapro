"use client";

import Link from "next/link";
import InsightCard from "@/components/InsightCard";
import { useScrollReveal, useStaggerDelay } from "@/lib/hooks";
import type { InsightPost } from "@/lib/data";

export default function InsightsPreview({ insights }: { insights: InsightPost[] }) {
  const { ref, revealed } = useScrollReveal();
  const getDelay = useStaggerDelay(100);

  return (
    <section ref={ref} className="bg-[var(--color-bg-primary)] py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <div className="flex items-center justify-between mb-14">
          <h2 className="font-serif text-[28px] md:text-[40px] font-bold text-[var(--color-primary)]">
            Latest Insights
          </h2>
          <Link
            href="/insights"
            className="ghost-link hidden sm:inline-flex items-center gap-1 text-base font-medium text-[var(--color-accent)]"
          >
            View All
            <svg className="arrow-icon w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((post, i) => (
            <div
              key={post.slug}
              className={`stagger-child ${revealed ? "revealed" : ""}`}
              style={getDelay(i)}
            >
              <InsightCard {...post} />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1 text-base font-medium text-[var(--color-accent)]"
          >
            View All Insights
          </Link>
        </div>
      </div>
    </section>
  );
}
