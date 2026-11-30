import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Kalam, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", display: "swap" });

const tiro = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: "400",
  variable: "--font-tiro",
  display: "swap",
});

// Handwriting, only for the envelope address: families write the guest's name by hand.
const kalam = Kalam({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--font-kalam",
  display: "swap",
});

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
  themeColor: "#170a0d",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${cinzel.variable} ${tiro.variable} ${kalam.variable} scroll-locked`}>
      <body>
        {children}
        <noscript>
          <style>{".env-stage{display:none!important}"}</style>
        </noscript>
      </body>
    </html>
  );
}
