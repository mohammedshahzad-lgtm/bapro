import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import { insightPosts } from "@/lib/data";
import InsightsFeed from "./InsightsFeed";
import NewsletterSignup from "./NewsletterSignup";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives on business analysis, requirements engineering, and building the right thing. Practical advice from BA Pro.",
  openGraph: {
    title: "Insights | BA Pro",
    description: "Perspectives on business analysis, requirements engineering, and building the right thing.",
  },
};

export default function InsightsPage() {
  return (
    <>
      <HeroSection
        headline="Insights"
        subtext="Perspectives on business analysis, requirements engineering, and building the right thing."
      />

      <InsightsFeed posts={insightPosts} />

      <NewsletterSignup />
    </>
  );
}
