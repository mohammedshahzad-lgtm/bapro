"use client";

import { useState } from "react";
import Link from "next/link";
import InsightCard from "@/components/InsightCard";
import type { InsightPost } from "@/lib/data";

const categories = ["All", "Requirements", "Strategy", "Practice", "Process"];

export default function InsightsFeed({ posts }: { posts: InsightPost[] }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered =
    activeFilter === "All"
      ? posts
      : posts.filter((p) => p.category === activeFilter);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visible.length < filtered.length;

  // Featured post (latest)
  const featured = posts[0];

  return (
    <>
      {/* Featured Post */}
      <section className="bg-[var(--color-bg-primary)] py-16">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
          <Link href={`/insights/${featured.slug}`} className="block group">
            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
              <div className="aspect-video bg-gradient-to-br from-[var(--color-accent-light)] to-[var(--color-bg-secondary)] rounded-xl flex items-center justify-center border border-[var(--color-border)]">
                <svg className="w-16 h-16 text-[var(--color-accent)] opacity-20" viewBox="0 0 48 48" fill="currentColor">
                  <rect x="6" y="6" width="36" height="36" rx="4" opacity="0.3" />
                  <path d="M14 18h20M14 24h16M14 30h12" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
                </svg>
              </div>
              <div>
                <span className="text-xs uppercase tracking-[1.5px] font-semibold text-[var(--color-accent)]">
                  {featured.category}
                </span>
                <h2 className="mt-3 font-serif text-[24px] md:text-[32px] font-bold text-[var(--color-primary)] leading-snug group-hover:text-[var(--color-accent)] transition-colors duration-200">
                  {featured.title}
                </h2>
                <p className="mt-4 text-base text-[var(--color-text-muted)] leading-[1.7]">
                  {featured.excerpt}
                </p>
                <span className="ghost-link inline-flex items-center gap-2 mt-6 text-base font-medium text-[var(--color-accent)]">
                  Read Article
                  <svg className="arrow-icon w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Filtered Grid */}
      <section className="bg-[var(--color-bg-primary)] py-16">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10">
          {/* Filter pills */}
          <div className="flex flex-wrap gap-3 mb-12" role="radiogroup" aria-label="Filter insights by category">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveFilter(cat); setVisibleCount(6); }}
                role="radio"
                aria-checked={activeFilter === cat}
                className={`px-5 py-2 text-sm font-medium rounded-full border transition-colors duration-200 ${
                  activeFilter === cat
                    ? "bg-[var(--color-primary)] text-white border-[var(--color-primary)]"
                    : "bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] border-[var(--color-border)] hover:border-[var(--color-border-hover)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visible.map((post) => (
              <InsightCard key={post.slug} {...post} />
            ))}
          </div>

          {hasMore && (
            <div className="mt-12 text-center">
              <button
                onClick={() => setVisibleCount((c) => c + 6)}
                className="inline-flex items-center justify-center h-12 px-8 text-base font-semibold text-[var(--color-primary)] border-2 border-[var(--color-primary)] rounded-full bg-transparent hover:bg-[var(--color-primary)] hover:text-white transition-colors duration-200"
              >
                Load More
              </button>
            </div>
          )}

          {filtered.length === 0 && (
            <p className="text-center text-[var(--color-text-muted)] py-12">
              No articles found in this category.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
