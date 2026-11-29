import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

// Self-hosted (Fontsource, OFL-1.1). next/font/google on Next 16.1.1 fails on
// Vercel because Google now serves extensionless /l/font?kit= URLs there.
const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

const playfair = localFont({
  src: [
    {
      path: "./fonts/playfair-display-latin-wght-normal.woff2",
      weight: "400 900",
      style: "normal",
    },
    {
      path: "./fonts/playfair-display-latin-wght-italic.woff2",
      weight: "400 900",
      style: "italic",
    },
  ],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bethhaddock.com"),
  alternates: { canonical: "/" },
  title: "Beth Haddock | Chief Legal Officer, Board Director & Strategic Advisor",
  description:
    "Chief Legal Officer · Board Director · Strategic Advisor. Advancing responsible innovation in digital finance.",
  keywords: [
    "chief legal officer",
    "board director",
    "strategic advisor",
    "digital assets",
    "crypto governance",
    "AI governance",
    "fintech compliance",
    "regulatory strategy",
  ],
  authors: [{ name: "Beth Haddock" }],
  openGraph: {
    title: "Beth Haddock | Chief Legal Officer, Board Director & Strategic Advisor",
    description:
      "Chief Legal Officer · Board Director · Strategic Advisor. Advancing responsible innovation in digital finance.",
    url: "https://bethhaddock.com",
    siteName: "Beth Haddock",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beth Haddock | Chief Legal Officer, Board Director & Strategic Advisor",
    description:
      "Chief Legal Officer · Board Director · Strategic Advisor. Advancing responsible innovation in digital finance.",
  },
};

// Schema.org JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://bethhaddock.com/#person",
      name: "Beth Haddock",
      jobTitle: "Chief Legal Officer",
      worksFor: { "@type": "Organization", name: "Mesh Connect", url: "https://www.meshpay.com" },
      description:
        "Advancing responsible innovation in digital finance.",
      url: "https://bethhaddock.com",
      sameAs: ["https://linkedin.com/in/bethhaddock"],
    },
    {
      "@type": "Organization",
      "@id": "https://bethhaddock.com/#organization",
      name: "Warburton Advisers",
      url: "https://bethhaddock.com/warburton",
      founder: { "@id": "https://bethhaddock.com/#person" },
    },
    {
      "@type": "WebSite",
      "@id": "https://bethhaddock.com/#website",
      url: "https://bethhaddock.com",
      name: "Beth Haddock",
      publisher: { "@id": "https://bethhaddock.com/#person" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
