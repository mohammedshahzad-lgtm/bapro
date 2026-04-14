import HeroSection from "@/components/HeroSection";
import ClientLogoBar from "@/components/ClientLogoBar";
import StatisticsBar from "@/components/StatisticsBar";
import FeaturedCaseStudy from "@/components/FeaturedCaseStudy";
import ProcessSteps from "@/components/ProcessSteps";
import TestimonialBlock from "@/components/TestimonialBlock";
import CTASection from "@/components/CTASection";
import ServicesGrid from "./ServicesGrid";
import InsightsPreview from "./InsightsPreview";
import JsonLd from "@/components/JsonLd";
import { services, stats, caseStudies, insightPosts } from "@/lib/data";

export default function HomePage() {
  const featured = caseStudies[0];
  const latestInsights = insightPosts.slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "BA Pro",
          url: "https://www.baproconsulting.com",
        }}
      />

      {/* Section 1: Hero */}
      <HeroSection
        variant="home"
        headline="Business analysis for the agent era. Strategy, rigour, and human-agent clarity."
        subtext="We help enterprises design the workflows, requirements, and operating models where humans and AI agents deliver real value together."
        primaryCTA={{ label: "Schedule a Discovery Call", href: "/contact" }}
        secondaryCTA={{ label: "See Our Work", href: "/work" }}
      />

      {/* Section 2: Client Logo Bar */}
      <ClientLogoBar />

      {/* Section 3: Services Overview */}
      <ServicesGrid services={services} />

      {/* Section 4: Statistics Bar */}
      <StatisticsBar stats={stats} />

      {/* Section 5: Featured Case Study */}
      <FeaturedCaseStudy caseStudy={featured} />

      {/* Section 6: How We Work */}
      <ProcessSteps />

      {/* Section 7: Testimonial */}
      <TestimonialBlock
        quote="BA Pro transformed how our team approaches requirements. We shipped the right product the first time -- not the third."
        name="Sarah Chen"
        role="VP of Product, Series B Fintech"
      />

      {/* Section 8: Insights Preview */}
      <InsightsPreview insights={latestInsights} />

      {/* Section 9: Bottom CTA */}
      <CTASection />
    </>
  );
}
