import type { ReactNode } from "react";
import Script from "next/script";
import { header, footer } from "@/lib/launch";
import styles from "./layout.module.css";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <link rel="stylesheet" href="/launch.css" />
      <a className={styles.skipLink} href="#main-content">
        Skip to main content
      </a>
      <div dangerouslySetInnerHTML={{ __html: header }} />
      <Script src="/launch.js" />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        {children}
      </main>
      <div dangerouslySetInnerHTML={{ __html: footer }} />
    </div>
  );
}
