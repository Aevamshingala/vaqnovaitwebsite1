import type React from "react";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title:
    "VAQNOVA | Enterprise Software Development & AI Solutions | Global Technology Partner",
  description:
    "VAQNOVA delivers enterprise-grade ERP systems, AI-powered solutions, and immersive game development. Specializing in Hotel Management ERP, School ERP, Gym Management, Text-to-Video AI, Text-to-3D AI, and custom software development for businesses worldwide. Transform your business with cutting-edge technology.",
  keywords: [
    "enterprise software development",
    "ERP solutions",
    "hotel management software",
    "school management system",
    "gym management ERP",
    "bus management system",
    "AI video generation",
    "text to video AI",
    "text to 3D AI",
    "3D asset generation",
    "game development company",
    "mobile app development",
    "web application development",
    "custom software development",
    "digital transformation",
    "cloud solutions",
    "SaaS development",
    "enterprise technology partner",
    "global software company",
    "AI integration services",
    "machine learning solutions",
    "business automation",
    "India software company",
    "international software development",
  ],
  authors: [{ name: "VAQNOVA", url: "https://vaqnova.com" }],
  creator: "VAQNOVA",
  publisher: "VAQNOVA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://vaqnova.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "VAQNOVA | Enterprise Software Development & AI Solutions",
    description:
      "Transform your business with enterprise-grade ERP systems, AI-powered solutions, and immersive game development. Your global technology partner for digital innovation.",
    url: "https://vaqnova.com",
    siteName: "VAQNOVA",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/vaqnova-logo.png",
        width: 512,
        height: 512,
        alt: "VAQNOVA - Technology Innovation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VAQNOVA | Enterprise Software & AI Solutions",
    description:
      "Enterprise-grade ERP systems, AI-powered solutions, and game development. Your global technology partner.",
    images: ["/vaqnova-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
  generator: "Next.js",
  icons: {
    icon: [{ url: "/vaqnova-logo.png", type: "image/png" }],
    apple: "/vaqnova-logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0a0a0f" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0f" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://vaqnova.com" />
        <meta name="geo.region" content="IN" />
        <meta name="geo.placename" content="India" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "VAQNOVA",
              url: "https://vaqnova.com",
              logo: "https://vaqnova.com/vaqnova-logo.png",
              description:
                "Enterprise-grade ERP systems, AI-powered solutions, and immersive game development for businesses worldwide.",
              sameAs: ["https://instagram.com/vaqnova_tech"],
              contactPoint: {
                "@type": "ContactPoint",
                email: "contact@vaqnova.com",
                contactType: "customer service",
                availableLanguage: ["English"],
              },
              areaServed: "Worldwide",
              serviceType: [
                "Enterprise Software Development",
                "ERP Solutions",
                "AI Solutions",
                "Game Development",
                "Mobile App Development",
                "Web Development",
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "VAQNOVA",
              url: "https://vaqnova.com",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://vaqnova.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
