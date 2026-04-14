interface JsonLdProps {
  data: Record<string, unknown>;
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BA Pro",
    url: "https://www.baproconsulting.com",
    logo: "https://www.baproconsulting.com/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      email: "hello@baproconsulting.com",
      contactType: "sales",
    },
    sameAs: ["https://linkedin.com/company/bapro"],
    description:
      "Business analysis consulting for organisations that can't afford to build the wrong thing.",
  };
}

export function serviceSchema(name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Organization",
      name: "BA Pro",
      url: "https://www.baproconsulting.com",
    },
    areaServed: "United Kingdom",
  };
}

export function blogPostingSchema(
  title: string,
  date: string,
  description: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    datePublished: date,
    author: {
      "@type": "Organization",
      name: "BA Pro",
    },
    publisher: {
      "@type": "Organization",
      name: "BA Pro",
      logo: { "@type": "ImageObject", url: "https://www.baproconsulting.com/logo.svg" },
    },
    description,
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
