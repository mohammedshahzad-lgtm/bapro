import Link from "next/link";

interface InsightCardProps {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export default function InsightCard({
  slug,
  title,
  category,
  date,
  readTime,
}: InsightCardProps) {
  const formatted = new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Link href={`/insights/${slug}`} className="block group">
      <article className="border border-[var(--color-border)] rounded-xl overflow-hidden card-hover">
        {/* Image placeholder */}
        <div className="aspect-video bg-gradient-to-br from-[var(--color-accent-light)] to-[var(--color-bg-secondary)] flex items-center justify-center">
          <svg className="w-12 h-12 text-[var(--color-accent)] opacity-30" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
            <rect x="6" y="6" width="36" height="36" rx="4" opacity="0.3" />
            <path d="M14 18h20M14 24h16M14 30h12" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
          </svg>
        </div>
        <div className="p-6">
          <span className="text-xs uppercase tracking-[1.5px] font-semibold text-[var(--color-accent)]">
            {category}
          </span>
          <h3 className="mt-2 text-lg font-semibold text-[var(--color-primary)] leading-snug group-hover:text-[var(--color-accent)] transition-colors duration-200">
            {title}
          </h3>
          <p className="mt-3 text-[13px] text-[var(--color-text-muted)]">
            {formatted} &middot; {readTime}
          </p>
        </div>
      </article>
    </Link>
  );
}
