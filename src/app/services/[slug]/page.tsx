import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import InsightCard from "@/components/InsightCard";
import ContactForm from "@/components/ContactForm";
import JsonLd, { serviceSchema } from "@/components/JsonLd";
import { services, caseStudies, insightPosts } from "@/lib/data";
import SubCapabilitiesGrid from "./SubCapabilitiesGrid";

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.longDescription,
    openGraph: {
      title: `${service.title} | BA Pro`,
      description: service.longDescription,
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedCaseStudy = caseStudies.find((cs) => cs.serviceSlug === service.slug);
  const relatedInsights = insightPosts.slice(0, 2);

  return (
    <>
      <JsonLd data={serviceSchema(service.title, service.longDescription)} />

      {/* Hero with breadcrumb */}
      <HeroSection
        headline={service.title}
        subtext={service.longDescription}
        primaryCTA={{ label: "Schedule a Discovery Call", href: "/contact" }}
        breadcrumb={[
          { label: "Services", href: "/services" },
          { label: service.title, href: `/services/${service.slug}` },
        ]}
      />

      {/* Sub-Capabilities Grid */}
      <SubCapabilitiesGrid capabilities={service.subCapabilities} />

      {/* Why BA Pro */}
      <section className="bg-[var(--color-bg-primary)] py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16">
            <div>
              <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-[var(--color-primary)] mb-8">
                Why BA Pro for {service.title}
              </h2>
              <div className="space-y-6">
                {service.whyContent.map((para, i) => (
                  <p key={i} className="text-base text-[var(--color-text-primary)] leading-[1.7]">
                    {para}
                  </p>
                ))}
              </div>
            </div>
            <div className="bg-[var(--color-bg-secondary)] border-l-4 border-[var(--color-accent)] p-8 rounded-lg h-fit">
              <p className="font-serif text-[22px] font-medium italic text-[var(--color-primary)] leading-snug">
                &ldquo;{service.pullQuote}&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Case Study (inline) */}
      {relatedCaseStudy && (
        <section className="bg-[var(--color-bg-secondary)] py-24">
          <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
            <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-[var(--color-primary)] mb-10">
              See It in Action
            </h2>
            <div className="bg-[var(--color-bg-primary)] rounded-xl overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
              <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr]">
                {/* Image placeholder */}
                <div className="aspect-[4/3] lg:aspect-auto bg-gradient-to-br from-[var(--color-accent-light)] to-[var(--color-bg-secondary)] flex items-center justify-center">
                  <svg className="w-20 h-20 text-[var(--color-accent)] opacity-20" viewBox="0 0 48 48" fill="currentColor">
                    <rect x="4" y="8" width="40" height="32" rx="4" opacity="0.3" />
                    <circle cx="16" cy="20" r="4" />
                    <path d="M4 36l12-12 8 8 8-12 12 16H4z" />
                  </svg>
                </div>
                <div className="p-8 lg:p-10">
                  <span className="text-xs uppercase tracking-[2px] font-semibold text-[var(--color-accent)]">
                    Case Study
                  </span>
                  <h3 className="mt-3 font-serif text-xl md:text-2xl font-bold text-[var(--color-primary)] leading-snug">
                    {relatedCaseStudy.title}
                  </h3>
                  <p className="mt-4 text-base text-[var(--color-text-muted)] leading-[1.7]">
                    {relatedCaseStudy.summary}
                  </p>
                  <Link
                    href={`/work/${relatedCaseStudy.slug}`}
                    className="ghost-link inline-flex items-center gap-2 mt-6 text-base font-medium text-[var(--color-accent)]"
                  >
                    Read Full Case Study
                    <svg className="arrow-icon w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Related Insights */}
      <section className="bg-[var(--color-bg-primary)] py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
          <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-[var(--color-primary)] mb-10">
            Related Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedInsights.map((post) => (
              <InsightCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </section>

      {/* Inline Contact Form */}
      <ContactForm
        heading={`Let's discuss your ${service.title.toLowerCase()} needs`}
      />
    </>
  );
}
