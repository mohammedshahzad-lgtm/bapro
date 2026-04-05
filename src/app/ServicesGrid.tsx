"use client";

import ServiceCard from "@/components/ServiceCard";
import { useScrollReveal, useStaggerDelay } from "@/lib/hooks";
import type { Service } from "@/lib/data";

export default function ServicesGrid({ services }: { services: Service[] }) {
  const { ref, revealed } = useScrollReveal();
  const getDelay = useStaggerDelay(100);

  return (
    <section ref={ref} className="bg-[var(--color-bg-primary)] py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <h2 className="font-serif text-[28px] md:text-[40px] font-bold text-[var(--color-primary)]">
          What We Do
        </h2>
        <p className="mt-4 text-lg text-[var(--color-text-muted)] max-w-[600px] mb-14">
          Five focused service areas, each designed to eliminate the waste, confusion, and rework that plague complex organisations.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.slug}
              className={`stagger-child ${revealed ? "revealed" : ""}`}
              style={getDelay(i)}
            >
              <ServiceCard
                title={service.title}
                description={service.shortDescription}
                href={`/services/${service.slug}`}
                icon={service.icon}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
