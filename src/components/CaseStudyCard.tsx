import Link from "next/link";

interface CaseStudyCardProps {
  slug: string;
  title: string;
  serviceTag: string;
  keyMetric: string;
  image?: string;
}

export default function CaseStudyCard({
  slug,
  title,
  serviceTag,
  keyMetric,
}: CaseStudyCardProps) {
  return (
    <Link href={`/work/${slug}`} className="block group">
      <article className="border border-[var(--color-border)] rounded-xl overflow-hidden card-hover">
        {/* Image placeholder */}
        <div className="aspect-[16/10] bg-gradient-to-br from-[var(--color-accent-light)] to-[var(--color-bg-secondary)] flex items-center justify-center">
          <svg className="w-16 h-16 text-[var(--color-accent)] opacity-30" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
            <rect x="4" y="8" width="40" height="32" rx="4" opacity="0.3" />
            <circle cx="16" cy="20" r="4" />
            <path d="M4 36l12-12 8 8 8-12 12 16H4z" />
          </svg>
        </div>
        <div className="p-6">
          <span className="text-xs uppercase tracking-[1.5px] font-semibold text-[var(--color-accent)]">
            {serviceTag}
          </span>
          <h3 className="mt-2 text-[20px] font-semibold text-[var(--color-primary)] leading-snug group-hover:text-[var(--color-accent)] transition-colors duration-200">
            {title}
          </h3>
          <p className="mt-2 text-sm font-medium text-[var(--color-text-muted)] italic">
            {keyMetric}
          </p>
        </div>
      </article>
    </Link>
  );
}
