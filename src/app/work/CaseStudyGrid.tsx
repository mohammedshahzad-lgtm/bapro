"use client";

import { useState } from "react";
import CaseStudyCard from "@/components/CaseStudyCard";
import { useScrollReveal, useStaggerDelay } from "@/lib/hooks";
import type { CaseStudy } from "@/lib/data";

const filterOptions = [
  "All",
  "Requirements Engineering",
  "Process Optimisation",
  "Stakeholder Alignment",
  "Digital Transformation Advisory",
  "BA Practice Building",
];

export default function CaseStudyGrid({ caseStudies }: { caseStudies: CaseStudy[] }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const { ref, revealed } = useScrollReveal();
  const getDelay = useStaggerDelay(100);

  const filtered =
    activeFilter === "All"
      ? caseStudies
      : caseStudies.filter((cs) => cs.serviceTag === activeFilter);

  return (
    <section ref={ref} className="bg-[var(--color-bg-primary)] py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        {/* Filter pills */}
        <div className="flex flex-wrap gap-3 mb-12" role="radiogroup" aria-label="Filter case studies by service">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              role="radio"
              aria-checked={activeFilter === filter}
              className={`px-5 py-2 text-sm font-medium rounded-full border transition-colors duration-200 ${
                activeFilter === filter
                  ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                  : "bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] border-[var(--color-border)] hover:border-[var(--color-border-hover)]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((cs, i) => (
            <div
              key={cs.slug}
              className={`stagger-child ${revealed ? "revealed" : ""}`}
              style={getDelay(i)}
            >
              <CaseStudyCard
                slug={cs.slug}
                title={cs.title}
                serviceTag={cs.serviceTag}
                keyMetric={cs.keyMetric}
                image={cs.image}
              />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-[var(--color-text-muted)] py-12">
            No case studies found for this category.
          </p>
        )}
      </div>
    </section>
  );
}
