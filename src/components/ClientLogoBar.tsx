"use client";

import { clientLogos } from "@/lib/data";

export default function ClientLogoBar() {
  return (
    <section className="bg-[var(--color-bg-secondary)] py-12">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
        <p className="text-sm uppercase tracking-[2px] font-medium text-[var(--color-text-muted)] text-center mb-8">
          Trusted by teams at
        </p>

        {/* Desktop: static flex */}
        <div className="hidden md:flex items-center justify-center gap-12 flex-wrap">
          {clientLogos.map((logo) => (
            <div
              key={logo}
              className="h-9 px-4 flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-200 cursor-default"
              title={logo}
            >
              <span className="text-lg font-semibold text-[var(--color-text-muted)] select-none">
                {logo}
              </span>
            </div>
          ))}
        </div>

        {/* Mobile: scrolling marquee */}
        <div className="md:hidden overflow-hidden">
          <div
            className="flex gap-12 w-max animate-[marquee_30s_linear_infinite]"
            aria-hidden="true"
          >
            {[...clientLogos, ...clientLogos].map((logo, i) => (
              <div
                key={`${logo}-${i}`}
                className="h-9 px-4 flex items-center justify-center grayscale opacity-50 flex-shrink-0"
              >
                <span className="text-lg font-semibold text-[var(--color-text-muted)] select-none whitespace-nowrap">
                  {logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
