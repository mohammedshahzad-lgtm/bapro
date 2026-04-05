import Link from "next/link";

interface HeroSectionProps {
  headline: string;
  subtext?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  variant?: "home" | "page" | "dark";
  breadcrumb?: { label: string; href: string }[];
  centered?: boolean;
}

export default function HeroSection({
  headline,
  subtext,
  primaryCTA,
  secondaryCTA,
  variant = "page",
  breadcrumb,
  centered = false,
}: HeroSectionProps) {
  const isDark = variant === "dark";
  const isHome = variant === "home";

  return (
    <section
      className={`relative ${
        isHome ? "min-h-[500px] h-[85vh] flex items-center justify-center" : "pt-[7.5rem] pb-16"
      } ${isDark ? "bg-[var(--color-section-dark)]" : "bg-[var(--color-bg-primary)]"}`}
    >
      {/* Subtle background pattern for home hero */}
      {isHome && (
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 50%, #2B7A78 0%, transparent 50%),
              radial-gradient(circle at 75% 50%, #0F1B2D 0%, transparent 50%)`,
          }}
          aria-hidden="true"
        />
      )}

      <div
        className={`relative mx-auto max-w-[1200px] px-6 md:px-8 lg:px-10 ${
          isHome || centered ? "text-center" : ""
        } ${isHome ? "" : "pt-[120px] pb-12"}`}
      >
        {/* Breadcrumb */}
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-[13px] font-medium text-[var(--color-text-muted)]">
              {breadcrumb.map((item, i) => (
                <li key={item.href} className="flex items-center gap-2">
                  {i > 0 && <span>/</span>}
                  {i < breadcrumb.length - 1 ? (
                    <Link href={item.href} className="hover:text-[var(--color-accent)] transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <span className={isDark ? "text-[rgba(255,255,255,0.6)]" : ""}>{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Headline */}
        <h1
          className={`font-serif font-bold leading-[1.15] hero-fade-up ${
            isHome
              ? "text-4xl md:text-[56px] max-w-4xl mx-auto"
              : isDark
              ? "text-[32px] md:text-[44px] max-w-[900px] text-white"
              : "text-[32px] md:text-[48px]"
          } ${!isDark ? "text-[var(--color-primary)]" : "text-white"}`}
          style={{ animationDelay: "200ms" }}
        >
          {headline}
        </h1>

        {/* Subtext */}
        {subtext && (
          <p
            className={`mt-6 text-lg md:text-xl leading-relaxed hero-fade-up ${
              isDark ? "text-[rgba(255,255,255,0.7)]" : "text-[var(--color-text-muted)]"
            } ${isHome || centered ? "max-w-[680px] mx-auto" : "max-w-[680px]"}`}
            style={{ animationDelay: "400ms" }}
          >
            {subtext}
          </p>
        )}

        {/* CTAs */}
        {(primaryCTA || secondaryCTA) && (
          <div
            className={`mt-8 flex flex-col sm:flex-row gap-4 hero-fade-up ${
              isHome || centered ? "items-center justify-center" : "items-start"
            }`}
            style={{ animationDelay: "600ms" }}
          >
            {primaryCTA && (
              <Link
                href={primaryCTA.href}
                className="inline-flex items-center justify-center h-14 px-8 text-base font-semibold text-white bg-[var(--color-accent)] rounded-full hover:bg-[var(--color-accent-hover)] hover:scale-[1.02] hover:shadow-[0_4px_16px_rgba(43,122,120,0.3)] active:scale-[0.98] transition-all duration-200 focus:outline-2 focus:outline-[var(--color-accent)] focus:outline-offset-2"
              >
                {primaryCTA.label}
              </Link>
            )}
            {secondaryCTA && (
              <Link
                href={secondaryCTA.href}
                className={`ghost-link inline-flex items-center gap-2 text-base font-medium ${
                  "text-[var(--color-accent)]"
                } hover:underline transition-colors duration-200`}
              >
                {secondaryCTA.label}
                <svg
                  className="arrow-icon w-5 h-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
