"use client";

import { useScrollReveal, useStaggerDelay } from "@/lib/hooks";
import type { TeamMember } from "@/lib/data";

export default function TeamGrid({ members }: { members: TeamMember[] }) {
  const { ref, revealed } = useScrollReveal();
  const getDelay = useStaggerDelay(100);

  return (
    <section ref={ref} className="bg-[var(--color-bg-primary)] py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <h2 className="font-serif text-[28px] md:text-[40px] font-bold text-[var(--color-primary)] mb-12">
          The Team
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {members.map((member, i) => (
            <div
              key={member.name}
              className={`group stagger-child ${revealed ? "revealed" : ""}`}
              style={getDelay(i)}
            >
              {/* Photo placeholder */}
              <div className="aspect-square bg-gradient-to-br from-[var(--color-accent-light)] to-[var(--color-bg-secondary)] rounded-xl flex items-center justify-center border border-[var(--color-border)] overflow-hidden grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-300">
                <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 20%, transparent)" }}>
                  <span className="text-2xl font-bold text-[var(--color-accent)]">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[var(--color-primary)]">
                {member.name}
              </h3>
              <p className="text-sm text-[var(--color-text-muted)]">
                {member.title}
              </p>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-[var(--color-text-muted)] hover:text-[var(--color-accent)] transition-colors duration-200"
                aria-label={`${member.name} LinkedIn profile`}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
