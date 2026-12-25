import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

/**
 * Indexing stays disabled through the build phases. Phase 9 replaces this
 * with launch metadata once the real origin, copy and legal pages are approved.
 */
export const metadata: Metadata = {
  title: {
    default: "101 Social — Foundation preview",
    template: "%s | 101 Social",
  },
  description:
    "Internal Phase 1 foundation preview for the 101 Social website. Not the public homepage.",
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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
