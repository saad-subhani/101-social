import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";

const manrope = localFont({
  src: "../../public/media/fonts/manrope.woff2",
  variable: "--font-heading",
  weight: "200 800",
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
    default: "101 Social — Visual style frame",
    template: "%s | 101 Social",
  },
  description:
    "Internal Phase 2 visual style frame and responsive layout preview for 101 Social. Not the final public homepage.",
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
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
