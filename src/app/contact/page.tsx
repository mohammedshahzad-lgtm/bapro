import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import ContactPageContent from "./ContactPageContent";

export const metadata: Metadata = {
  title: "Let's Talk",
  description:
    "Get in touch with BA Pro. Whether you have a specific challenge or just want to explore how better business analysis can help your team.",
  openGraph: {
    title: "Let's Talk | BA Pro",
    description: "Get in touch with BA Pro. Let's start a conversation about how we can help.",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact BA Pro",
          description: "Get in touch with BA Pro.",
          telephone: "+44 xxx xxx xxxx",
          email: "hello@baproconsulting.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "London",
            addressCountry: "GB",
          },
        }}
      />

      <ContactPageContent />
    </>
  );
}
