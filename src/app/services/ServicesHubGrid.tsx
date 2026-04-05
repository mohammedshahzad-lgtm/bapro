"use client";

import ServiceCard from "@/components/ServiceCard";
import { useScrollReveal, useStaggerDelay } from "@/lib/hooks";
import type { Service } from "@/lib/data";

export default function ServicesHubGrid({ services }: { services: Service[] }) {
  const { ref, revealed } = useScrollReveal();
  const getDelay = useStaggerDelay(100);

  return (
    <section ref={ref} className="bg-[var(--color-bg-primary)] py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <div
              key={service.slug}
              className={`stagger-child ${revealed ? "revealed" : ""} ${
                i === services.length - 1 && services.length % 2 !== 0 ? "md:col-span-2 md:max-w-[50%] md:mx-auto" : ""
              }`}
              style={getDelay(i)}
            >
              <ServiceCard
                title={service.title}
                description={service.longDescription}
                href={`/services/${service.slug}`}
                icon={service.icon}
                large
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
