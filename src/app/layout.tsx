import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Mukta, Newsreader, Rozha_One } from "next/font/google";
import "./globals.css";

// Rozha One: high-contrast Latin and Devanagari display, the voice of a Rajasthani patrika and a palace poster.
const rozha = Rozha_One({ subsets: ["latin", "devanagari"], weight: "400", variable: "--font-rozha", display: "swap" });
// Mukta: calm Latin and Devanagari text face for everything people read.
const mukta = Mukta({ subsets: ["latin", "devanagari"], weight: ["400", "500", "600"], variable: "--font-mukta", display: "swap" });

// The studio band (same on every design and the showcase).
const newsreader = Newsreader({ subsets: ["latin"], variable: "--font-newsreader", display: "swap" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // Private invitation: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#10142a",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${rozha.variable} ${mukta.variable} ${newsreader.variable} ${hanken.variable} scroll-locked`}>
      <body>
        {children}
      </body>
    </html>
  );
}
