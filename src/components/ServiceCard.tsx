import Link from "next/link";
import ServiceIcon from "./ServiceIcon";

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon: string;
  large?: boolean;
}

export default function ServiceCard({ title, description, href, icon, large = false }: ServiceCardProps) {
  return (
    <Link href={href} className="block group">
      <div
        className={`bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-xl card-hover group-hover:border-[var(--color-accent)] ${
          large ? "p-10 min-h-[280px]" : "p-8"
        }`}
      >
        <div className="w-12 h-12 text-[var(--color-accent)] mb-5">
          <ServiceIcon name={icon} />
        </div>
        <h3
          className={`font-semibold text-[var(--color-primary)] mb-3 ${
            large ? "text-xl" : "text-[20px]"
          }`}
        >
          {title}
        </h3>
        <p
          className={`text-[var(--color-text-muted)] leading-relaxed mb-4 ${
            large ? "text-base" : "text-[15px]"
          }`}
        >
          {description}
        </p>
        <span className="ghost-link inline-flex items-center gap-1 text-[15px] font-medium text-[var(--color-accent)]">
          Learn more
          <svg className="arrow-icon w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}
