import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/CTASection";
import { caseStudies } from "@/lib/data";
import CaseStudyGrid from "./CaseStudyGrid";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Real outcomes from real engagements. Every project listed here delivered measurable results for our clients.",
  openGraph: {
    title: "Our Work | BA Pro",
    description: "Real outcomes from real engagements. Every project delivered measurable results.",
  },
};

export default function WorkPage() {
  return (
    <>
      <HeroSection
        headline="Our Work"
        subtext="Real outcomes from real engagements. Every project listed here delivered measurable results."
      />

      <CaseStudyGrid caseStudies={caseStudies} />

      <CTASection />
    </>
  );
}
