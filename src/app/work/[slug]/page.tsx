import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import CaseStudyCard from "@/components/CaseStudyCard";
import TestimonialBlock from "@/components/TestimonialBlock";
import CTASection from "@/components/CTASection";
import JsonLd from "@/components/JsonLd";
import { caseStudies } from "@/lib/data";
import ResultsSection from "./ResultsSection";

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return {
    title: cs.title,
    description: cs.summary,
    openGraph: {
      title: `${cs.title} | BA Pro`,
      description: cs.summary,
      type: "article",
    },
  };
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  const related = caseStudies.filter((c) => c.slug !== cs.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: cs.title,
          description: cs.summary,
          author: { "@type": "Organization", name: "BA Pro" },
          publisher: {
            "@type": "Organization",
            name: "BA Pro",
            logo: { "@type": "ImageObject", url: "https://www.baproconsulting.com/logo.svg" },
          },
        }}
      />

      {/* Dark Hero */}
      <section className="bg-[var(--color-section-dark)] pt-[140px] pb-20">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-[13px] font-medium text-[rgba(255,255,255,0.5)]">
              <li><Link href="/work" className="hover:text-white transition-colors">Work</Link></li>
              <li>/</li>
              <li className="text-[rgba(255,255,255,0.7)]">{cs.title}</li>
            </ol>
          </nav>

          <span className="text-[13px] uppercase tracking-[2px] font-semibold text-[#2B7A78] mb-4 block">
            {cs.serviceTag}
          </span>
          <h1 className="font-serif text-[32px] md:text-[44px] font-bold text-white max-w-[900px] leading-tight hero-fade-up">
            {cs.title}
          </h1>
          <div className="flex flex-wrap gap-8 mt-8 text-sm text-[rgba(255,255,255,0.7)]">
            <span>Client: {cs.client}</span>
            <span className="hidden sm:inline">|</span>
            <span>Industry: {cs.industry}</span>
            <span className="hidden sm:inline">|</span>
            <span>Duration: {cs.duration}</span>
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="bg-[var(--color-bg-primary)] py-20">
        <div className="mx-auto max-w-[720px] px-6 md:px-8 lg:px-10">
          <h2 className="font-serif text-[28px] font-bold text-[var(--color-primary)] mb-8">
            The Challenge
          </h2>
          <div className="space-y-6">
            {cs.challenge.map((para, i) => (
              <p key={i} className="text-[17px] text-[var(--color-text-primary)] leading-[1.7]">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-[var(--color-bg-secondary)] py-20">
        <div className="mx-auto max-w-[720px] px-6 md:px-8 lg:px-10">
          <h2 className="font-serif text-[28px] font-bold text-[var(--color-primary)] mb-8">
            Our Approach
          </h2>
          <div className="space-y-6">
            {cs.approach.map((para, i) => (
              <p key={i} className="text-[17px] text-[var(--color-text-primary)] leading-[1.7]">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <ResultsSection results={cs.results} qualitativeOutcome={cs.qualitativeOutcome} />

      {/* Testimonial */}
      {cs.testimonial && (
        <TestimonialBlock
          quote={cs.testimonial.quote}
          name={cs.testimonial.name}
          role={cs.testimonial.role}
          variant="light"
        />
      )}

      {/* Related Case Studies */}
      <section className="bg-[var(--color-bg-primary)] py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
          <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-[var(--color-primary)] mb-10">
            More Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((r) => (
              <CaseStudyCard
                key={r.slug}
                slug={r.slug}
                title={r.title}
                serviceTag={r.serviceTag}
                keyMetric={r.keyMetric}
                image={r.image}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
