import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import { MotionConfig } from "motion/react";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { SITE } from "@/lib/site";
import "./globals.css";

// Editorial display serif (variable). latin-ext covers Turkish glyphs.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Clean body sans (variable).
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.legalName} — ${SITE.tagline}`,
    template: `%s — ${SITE.name}`,
  },
  description:
    "1988'den bu yana inşaat ve yenilenebilir enerjide faaliyet gösteren bir şirketler grubu. Türkmenistan'da kampüs, otel ve konut projeleri; Türkiye'de güneş enerji santralleri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${fraunces.variable} ${figtree.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <MotionConfig reducedMotion="user">
          <SmoothScroll>
            <SiteNav />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </SmoothScroll>
        </MotionConfig>
      </body>
    </html>
  );
}
