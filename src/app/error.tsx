"use client";

import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark/Wordmark";
import styles from "./status.module.css";

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className={styles.statusPage}>
      <div className={styles.statusCard}>
        <Link href="/" className={styles.statusBrand} aria-label="101 Social — home">
          <Wordmark />
        </Link>
        <p className={styles.statusEyebrow}>Something went wrong</p>
        <h1 className={styles.statusTitle}>We hit an unexpected snag.</h1>
        <p className={styles.statusBody}>
          Nothing you entered was submitted or saved. Try loading the page
          again, or return to the style frame.
        </p>
        <div className={styles.statusActions}>
          <button
            className={styles.statusAction}
            type="button"
            onClick={() => reset()}
          >
            Try again
          </button>
          <Link className={styles.statusSecondary} href="/">
            Back to the style frame
          </Link>
        </div>
      </div>
    </main>
  );
}
