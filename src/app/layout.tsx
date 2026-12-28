import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

const spaceGrotesk = localFont({
  src: "../../public/wp-content/themes/Hireinfluence/fonts/SpaceGrotesk/SpaceGrotesk-Bold.woff2",
  variable: "--font-heading",
  weight: "700",
  style: "normal",
  display: "swap",
  fallback: ["Avenir Next", "Segoe UI", "system-ui", "sans-serif"],
});

const inter = localFont({
  src: "../../public/media/fonts/inter.woff2",
  variable: "--font-body",
  weight: "100 900",
  style: "normal",
  display: "swap",
  fallback: ["Segoe UI", "system-ui", "-apple-system", "sans-serif"],
});

/**
 * Indexing stays disabled through the build phases. Launch metadata arrives in
 * a later phase once the real origin, copy and legal pages are approved.
 */
export const metadata: Metadata = {
  title: {
    default: "101 Social — Creator-led influencer marketing",
    template: "%s | 101 Social",
  },
  description:
    "101 Social connects brands with the right creators to build meaningful content and reach the audiences that matter.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#17231F",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <head><link rel="stylesheet" href="/cursor.css" /></head>
      <body>
        <div id="custom-cursor-circle" aria-hidden="true" />
        {children}
        <Script src="/cursor.js" />
      </body>
    </html>
  );
}
