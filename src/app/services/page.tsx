import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import StatisticsBar from "@/components/StatisticsBar";
import ProcessSteps from "@/components/ProcessSteps";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import { services, stats, faqItems } from "@/lib/data";
import ServicesHubGrid from "./ServicesHubGrid";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business analysis consulting services: requirements engineering, process optimisation, stakeholder alignment, digital transformation advisory, and BA practice building.",
  openGraph: {
    title: "Services | BA Pro",
    description:
      "We help organisations make better decisions faster -- from defining the right requirements to transforming how your teams analyse, plan, and deliver.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqItems)} />

      <HeroSection
        headline="Services"
        subtext="We help organisations make better decisions faster -- from defining the right requirements to transforming how your teams analyse, plan, and deliver."
      />

      <ServicesHubGrid services={services} />

      <StatisticsBar stats={stats} />

      <ProcessSteps />

      <FAQAccordion items={faqItems} />

      <CTASection />
    </>
  );
}
