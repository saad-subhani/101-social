import type { ReactNode } from "react";
import { SiteFooter } from "@/components/shell/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/shell/SiteHeader/SiteHeader";
import styles from "./layout.module.css";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <a className={styles.skipLink} href="#main-content">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main-content" className={styles.main} tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
