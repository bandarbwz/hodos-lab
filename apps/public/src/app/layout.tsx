/**
 * @file apps/public/src/app/layout.tsx
 * @description
 * Root layout for the HODOS LAB Public Website (`apps/public`).
 * Loads official brand fonts (Sora, Manrope) plus Montserrat ExtraBold for
 * the bold geometric Hero display typography.
 */
import type { Metadata } from "next";
import { Manrope, Montserrat, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroIntroPreloader } from "@/components/brand/HeroIntroPreloader";
import { TransitionProvider } from "@/components/layout/TransitionProvider";
import { SITE_CONFIG } from "@/config/site";

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — Where Skills Meet Industry`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${montserrat.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal selection:bg-burgundy selection:text-ivory">
        <TransitionProvider>
          <HeroIntroPreloader />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </TransitionProvider>
      </body>
    </html>
  );
}
