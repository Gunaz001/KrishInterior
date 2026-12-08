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
  metadataBase: new URL("https://krishinteriors.in"),
  alternates: {
    canonical: "https://krishinteriors.in/",
  },
  title: {
    default: "KRISH INTERIOR & DESIGNER | Luxury Interior Design & Modular Kitchens in Chennai",
    template: "%s | KRISH INTERIOR & DESIGNER",
  },
  description:
    "KRISH INTERIOR & DESIGNER is a premier interior design and modular kitchen studio in Porur, Chennai, crafting timeless residential and commercial spaces with architectural precision.",
  keywords: [
    "Krish Interior and Designer",
    "Krish Interiors Chennai",
    "Interior Designer in Porur Chennai",
    "Modular Kitchen in Porur Chennai",
    "WPC Kitchen Chennai",
    "WPC Door Chennai",
    "Pooja Room Interior Design Chennai",
    "Wardrobes and Loft Covering Chennai",
    "False Ceiling Design Porur Chennai",
    "Anti-Termite Modular Kitchen Chennai",
    "Luxury Residential Interiors Chennai",
    "Commercial Interior Design Chennai",
    "Best Interior Designers in Kandasamy Nagar Porur",
  ],
  icons: {
    icon: [
      { url: "/images/krish-logo.png", type: "image/png" },
    ],
    shortcut: "/images/krish-logo.png",
    apple: "/images/krish-logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://krishinteriors.in",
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
    telephone: SITE_CONFIG.phoneHref.replace("tel:", ""),
    email: SITE_CONFIG.email,
    image: "/images/hero-interior.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "No.189/2ab, 3rd cross street, Kandasamy nagar, Porur",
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
