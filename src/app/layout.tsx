import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd, { organizationSchema } from "@/components/JsonLd";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BA Pro | Business Analysis Consulting",
    template: "%s | BA Pro",
  },
  description:
    "Business analysis consulting for organisations that can't afford to build the wrong thing. Requirements engineering, process optimisation, stakeholder alignment, and digital transformation advisory.",
  metadataBase: new URL("https://www.baproconsulting.com"),
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.baproconsulting.com",
    siteName: "BA Pro",
    title: "BA Pro | Business Analysis Consulting",
    description:
      "Business analysis consulting for organisations that can't afford to build the wrong thing.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BA Pro | Business Analysis Consulting",
    description:
      "Business analysis consulting for organisations that can't afford to build the wrong thing.",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.baproconsulting.com" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerif.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Prevent FOUC for theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t)}else{document.documentElement.removeAttribute('data-theme')}}catch(e){}})()`,
          }}
        />
        <JsonLd data={organizationSchema()} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <a href="#main-content" className="skip-to-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
