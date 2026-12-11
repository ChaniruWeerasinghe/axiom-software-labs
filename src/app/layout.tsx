import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CookieBanner } from "@/components/ui/CookieBanner";
import { CursorDustTrail } from "@/components/ui/CursorDustTrail";
import { SantaSleighFlyby } from "@/components/ui/SantaSleighFlyby";
import { SeasonalDealsWidget } from "@/components/ui/SeasonalDealsWidget";
import { SnowfallOverlay } from "@/components/ui/SnowfallOverlay";
import { ToastProvider } from "@/components/ui/Toast";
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
  title: {
    default: "Axiom Software Labs | Modern Websites & Software Collective",
    template: "%s | Axiom Software Labs",
  },
  description:
    "Axiom Software Labs builds fast, mobile-first websites and custom software for local businesses—offering modern redesigns, reliable hosting, and flexible starter pricing.",
  keywords: [
    "Axiom Software Labs",
    "web development Sri Lanka",
    "restaurant website design",
    "small business websites",
    "Next.js web studio",
  ],
  openGraph: {
    title: "Axiom Software Labs | Radically Modern Websites",
    description:
      "Fast, mobile-first websites crafted for local businesses ready to earn instant trust online.",
    type: "website",
    locale: "en_US",
    siteName: "Axiom Software Labs",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#1E202B]">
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
