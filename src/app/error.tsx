"use client";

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
        <p className={styles.statusEyebrow}>Something went wrong</p>
        <h1 className={styles.statusTitle}>We hit an unexpected snag.</h1>
        <p className={styles.statusBody}>
          Nothing you entered was submitted or saved. Try loading the page
          again, or return to the foundation preview.
        </p>
        <button
          className={styles.statusAction}
          type="button"
          onClick={() => reset()}
        >
          Try again
        </button>
      </div>
    </main>
  );
}
