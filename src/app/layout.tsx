import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F4F1EA",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.krishinterior.in"),
  title: {
    default: "KRISH INTERIOR & DESIGNER | Luxury Interior Design & Modular Kitchens in Chennai",
    template: "%s | KRISH INTERIOR & DESIGNER",
  },
  description:
    "KRISH INTERIOR & DESIGNER is a premier interior design and modular kitchen studio in Porur, Chennai, crafting timeless residential and commercial spaces with architectural precision.",
  keywords: [
    "Krish Interior and Designer",
    "Interior Design Chennai",
    "Modular Kitchen Chennai",
    "Porur Interior Designers",
    "Luxury Residential Interiors",
    "Commercial Interior Design Chennai",
    "Bespoke Modular Kitchens",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.krishinterior.in",
    siteName: "KRISH INTERIOR & DESIGNER",
    title: "KRISH INTERIOR & DESIGNER | Spaces That Inspire. Designs That Belong.",
    description:
      "Transforming everyday spaces into timeless expressions of architecture, comfort, and individuality. Modular Kitchen & Interior Design Studio in Chennai.",
    images: [
      {
        url: "/images/hero-interior.jpg",
        width: 1920,
        height: 1080,
        alt: "KRISH INTERIOR & DESIGNER — Architectural Luxury Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KRISH INTERIOR & DESIGNER | Luxury Interior Design & Modular Kitchens",
    description:
      "Transforming everyday spaces into timeless expressions of architecture, comfort, and individuality.",
    images: ["/images/hero-interior.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "InteriorDesignBusiness",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.websiteUrl,
    telephone: SITE_CONFIG.phoneHref.replace("tel:", ""),
    email: SITE_CONFIG.email,
    image: "https://www.krishinterior.in/images/hero-interior.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No.189, 9th Street, Samayapuram, Karambakkam, Porur",
      addressLocality: "Chennai",
      addressRegion: "TN",
      postalCode: "600116",
      addressCountry: "IN",
    },
    areaServed: "Chennai",
    description:
      "Modular Kitchen and Interior Design studio specializing in bespoke residential and commercial interiors.",
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-ivory text-charcoal antialiased selection:bg-bronze selection:text-ivory">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
