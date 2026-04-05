"use client";

import { useScrollReveal } from "@/lib/hooks";

interface TestimonialBlockProps {
  quote: string;
  name: string;
  role: string;
  variant?: "dark" | "light";
}

export default function TestimonialBlock({
  quote,
  name,
  role,
  variant = "dark",
}: TestimonialBlockProps) {
  const { ref, revealed } = useScrollReveal();
  const isDark = variant === "dark";

  return (
    <section
      ref={ref}
      className={`py-20 ${isDark ? "bg-[var(--color-section-dark)]" : "bg-[var(--color-bg-primary)]"}`}
    >
      <div className="mx-auto max-w-[800px] px-6 md:px-8 lg:px-10 text-center relative">
        {/* Decorative quote mark */}
        <div
          className="font-serif text-[120px] leading-none text-[var(--color-accent)] opacity-15 absolute -top-8 left-1/2 -translate-x-1/2 select-none"
          aria-hidden="true"
        >
          &ldquo;
        </div>

        <blockquote
          className={`fade-up ${revealed ? "revealed" : ""}`}
        >
          <p
            className={`font-serif text-[22px] md:text-[28px] font-normal italic leading-[1.5] ${
              isDark ? "text-white" : "text-[var(--color-primary)]"
            }`}
          >
            &ldquo;{quote}&rdquo;
          </p>
        </blockquote>

        <div
          className={`flex items-center justify-center gap-4 mt-8 fade-up ${
            revealed ? "revealed" : ""
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          {/* Placeholder headshot */}
          <div
            className="w-14 h-14 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-accent-light)] flex items-center justify-center text-[var(--color-accent)] font-semibold text-lg"
            aria-hidden="true"
          >
            {name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div className="text-left">
            <div
              className={`text-base font-semibold ${
                isDark ? "text-white" : "text-[var(--color-primary)]"
              }`}
            >
              {name}
            </div>
            <div
              className={`text-sm ${
                isDark ? "text-[rgba(255,255,255,0.6)]" : "text-[var(--color-text-muted)]"
              }`}
            >
              {role}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
