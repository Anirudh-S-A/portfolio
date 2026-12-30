import type { Metadata } from "next";
import { Archivo, Fraunces, IBM_Plex_Mono } from "next/font/google";
import { BackToTop } from "@/components/interactions/back-to-top";
import { AmbientOrbs } from "@/components/interactions/ambient-orbs";
import { BottomDock } from "@/components/layout/bottom-dock";
import { CursorGlow } from "@/components/interactions/cursor-glow";
import { IntroLoader } from "@/components/interactions/intro-loader";
import { SmoothScroll } from "@/components/interactions/smooth-scroll";
import { CommandPalette } from "@/components/interactions/command-palette";
import { ToastProvider } from "@/components/interactions/toast";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { profile } from "@/data/profile";
import { SITE_URL } from "@/lib/site";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteTitle = `${profile.name} — Portfolio`;
const siteDescription = `${profile.role} based in ${profile.location}. Projects, experience, writing, and contact — built with Next.js, React, and TypeScript.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: siteTitle,
    template: "%s",
  },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteTitle,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Runs before first paint: stamps the correct theme (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${archivo.variable} ${fraunces.variable} ${plexMono.variable} antialiased`}>
        <ThemeProvider>
          <ToastProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[80] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:font-mono focus:text-label focus:tracking-[0.14em] focus:text-accent-foreground focus:uppercase focus:shadow-overlay"
            >
              Skip to content
            </a>
            <AmbientOrbs />
            <IntroLoader />
            <SmoothScroll />
            <CursorGlow />
            <div
              aria-hidden="true"
              className="grain-overlay pointer-events-none fixed inset-0 z-[35] opacity-[0.05] mix-blend-overlay"
            />
            {children}
            <BottomDock />
            <BackToTop />
            <CommandPalette />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
