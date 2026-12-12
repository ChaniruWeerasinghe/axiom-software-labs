import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CookieBanner } from "@/components/ui/CookieBanner";
import { CursorDustTrail } from "@/components/ui/CursorDustTrail";
import { SantaSleighFlyby } from "@/components/ui/SantaSleighFlyby";
import { SeasonalDealsWidget } from "@/components/ui/SeasonalDealsWidget";
import { SnowfallOverlay } from "@/components/ui/SnowfallOverlay";
import { ToastProvider } from "@/components/ui/Toast";
import { SITE_URL } from "@/config/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Axiom Software Labs | Web Design & Custom Software Studio in Sri Lanka",
    template: "%s | Axiom Software Labs",
  },
  description:
    "Axiom Software Labs is a 5-founder engineering & design collective in Colombo, Sri Lanka building fast, mobile-first Next.js websites, local business storefronts, SSL recovery, and custom software in days.",
  keywords: [
    "Axiom Software Labs",
    "web design Sri Lanka",
    "website development Colombo",
    "Next.js agency Sri Lanka",
    "local business website Sri Lanka",
    "restaurant website design Colombo",
    "mobile-first storefront Sri Lanka",
    "Google Maps website builder Sri Lanka",
    "custom software development Colombo",
    "technical SEO Sri Lanka",
    "small business web development",
  ],
  authors: [{ name: "Axiom Software Labs", url: SITE_URL }],
  creator: "Axiom Software Labs",
  publisher: "Axiom Software Labs",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Axiom Software Labs | Radically Modern Websites",
    description:
      "Fast, mobile-first websites and custom software crafted for Sri Lankan local businesses ready to earn instant trust online.",
    url: SITE_URL,
    type: "website",
    locale: "en_US",
    siteName: "Axiom Software Labs",
  },
  twitter: {
    card: "summary_large_image",
    title: "Axiom Software Labs | Radically Modern Websites",
    description:
      "Launch in days with fast, mobile-first craft built for local businesses ready to earn instant trust online.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: "Axiom Software Labs",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.svg`,
      },
      image: `${SITE_URL}/opengraph-image`,
      description:
        "A 5-co-founder software engineering and web studio in Colombo, Sri Lanka specializing in fast, mobile-first Next.js storefronts, Google Maps conversions, SSL/domain recovery, and custom web software.",
      parentOrganization: {
        "@type": "Organization",
        name: "C-Stacks",
        url: "https://cstacks.app",
      },
      email: "hello@cstacks.app",
      foundingDate: "2025",
      numberOfEmployees: {
        "@type": "QuantitativeValue",
        value: 5,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Colombo",
        addressRegion: "Western Province",
        addressCountry: "LK",
      },
      areaServed: [
        {
          "@type": "Country",
          name: "Sri Lanka",
        },
        "Worldwide",
      ],
      knowsAbout: [
        "Next.js Web Development",
        "Mobile-First Web Design",
        "Local Business Digital Storefronts",
        "Google Business Profile & Maps Optimization",
        "Technical SEO & Schema.org Engineering",
        "Generative Engine Optimization (GEO)",
        "Custom Web Applications & Booking Portals",
        "SSL Migration & Static Edge Hosting",
      ],
      publishingPrinciples: `${SITE_URL}/terms`,
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@cstacks.app",
        contactType: "customer service",
        availableLanguage: ["English", "Sinhala"],
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Web & Software Packages",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Starter Presence Storefront",
              description:
                "Turn a bare Google Maps pin into a fast, mobile-first business website in 5-7 days.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Modern Mobile Redesign",
              description:
                "Full UI/UX overhaul replacing outdated desktop pages with 99+ Lighthouse performance and SSL recovery in 7-10 days.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Custom Web & Software Engineering",
              description:
                "Tailored Next.js reservation, ordering, and business workflow applications engineered directly with our collective.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Axiom Software Labs",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#1E202B]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <CursorDustTrail />
        <SmoothScrollProvider>
          <ToastProvider>
            {children}
            <SeasonalDealsWidget />
            <SnowfallOverlay />
            <SantaSleighFlyby />
            <CookieBanner />
          </ToastProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
