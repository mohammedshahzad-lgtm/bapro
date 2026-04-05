import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { teamMembers, values } from "@/lib/data";
import FounderStory from "./FounderStory";
import ValuesGrid from "./ValuesGrid";
import TeamGrid from "./TeamGrid";

export const metadata: Metadata = {
  title: "About",
  description:
    "We're BA Pro. Business analysis consulting for teams that build software, run operations, and transform organisations.",
  openGraph: {
    title: "About | BA Pro",
    description: "Business analysis consulting for teams that build software, run operations, and transform organisations.",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About BA Pro",
          description: "Business analysis consulting for teams that build software, run operations, and transform organisations.",
        }}
      />

      <HeroSection
        headline="We're BA Pro."
        subtext="Business analysis consulting for teams that build software, run operations, and transform organisations."
      />

      <FounderStory />

      <ValuesGrid values={values} />

      <TeamGrid members={teamMembers} />

      {/* Certifications */}
      <section className="bg-[var(--color-bg-primary)] py-16">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10 text-center">
          <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-[var(--color-primary)] mb-10">
            Certifications &amp; Partnerships
          </h2>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {["IIBA", "CBAP", "BCS", "SAFe", "PMI-PBA"].map((badge) => (
              <div
                key={badge}
                className="h-[60px] px-6 flex items-center justify-center border border-[var(--color-border)] rounded-lg grayscale-[0.3] hover:grayscale-0 transition-all duration-300 cursor-default"
                title={`${badge} Certified`}
              >
                <span className="text-base font-semibold text-[var(--color-text-muted)]">
                  {badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
