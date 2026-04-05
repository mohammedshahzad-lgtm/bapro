import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import InsightCard from "@/components/InsightCard";
import CTASection from "@/components/CTASection";
import JsonLd, { blogPostingSchema } from "@/components/JsonLd";
import { insightPosts } from "@/lib/data";

export async function generateStaticParams() {
  return insightPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = insightPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | BA Pro`,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default async function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = insightPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = insightPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const formatted = new Date(post.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <>
      <JsonLd data={blogPostingSchema(post.title, post.date, post.excerpt)} />

      {/* Article Header */}
      <section className="bg-[var(--color-bg-primary)] pt-[120px] pb-12">
        <div className="mx-auto max-w-[720px] px-6 md:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-muted)]">
              <li><Link href="/insights" className="hover:text-[var(--color-accent)] transition-colors">Insights</Link></li>
              <li>/</li>
              <li>{post.category}</li>
            </ol>
          </nav>
          <span className="text-xs uppercase tracking-[1.5px] font-semibold text-[var(--color-accent)]">
            {post.category}
          </span>
          <h1 className="mt-3 font-serif text-[32px] md:text-[44px] font-bold text-[var(--color-primary)] leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-sm text-[var(--color-text-muted)]">
            {formatted} &middot; {post.readTime}
          </p>
        </div>
      </section>

      {/* Article Body (placeholder content) */}
      <section className="bg-[var(--color-bg-primary)] pb-20">
        <div className="mx-auto max-w-[720px] px-6 md:px-8 lg:px-10">
          <div className="space-y-6 text-[17px] text-[var(--color-text-primary)] leading-[1.7]">
            <p>{post.excerpt}</p>
            <p>
              This is a placeholder for the full article content. In production, this would be sourced from a CMS like Sanity.io or Contentlayer, providing rich text formatting, embedded images, code blocks, and pull quotes.
            </p>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] pt-4">
              The Core Problem
            </h2>
            <p>
              The challenge most organisations face isn&apos;t a lack of tools or talent. It&apos;s a lack of structured analysis at the right moments in the delivery lifecycle. When teams skip the analysis phase -- or treat it as a formality -- the downstream consequences are predictable and expensive.
            </p>
            <p>
              The good news is that these problems are entirely solvable. With the right frameworks, the right conversations, and a willingness to invest time upfront, teams can dramatically reduce waste and improve delivery outcomes.
            </p>
            <h2 className="font-serif text-2xl font-bold text-[var(--color-primary)] pt-4">
              A Practical Approach
            </h2>
            <p>
              Start by asking three questions before any significant piece of work begins: What problem are we solving? How will we know we&apos;ve solved it? Who needs to agree on the approach? These questions sound simple, but consistently asking them -- and insisting on clear answers -- is one of the highest-leverage improvements any team can make.
            </p>
            <p>
              The organisations that get this right don&apos;t just deliver faster. They deliver the right things. And in a world where most technology investments fail to deliver their expected value, that difference matters more than speed alone.
            </p>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="bg-[var(--color-bg-secondary)] py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
          <h2 className="font-serif text-[28px] md:text-[32px] font-bold text-[var(--color-primary)] mb-10">
            More Insights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((p) => (
              <InsightCard key={p.slug} {...p} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
