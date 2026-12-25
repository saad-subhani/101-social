import Link from "next/link";
import styles from "./status.module.css";

export default function NotFound() {
  return (
    <main className={styles.statusPage}>
      <div className={styles.statusCard}>
        <p className={styles.statusEyebrow}>404 · Off the map</p>
        <h1 className={styles.statusTitle}>
          This page isn&apos;t part of the plan.
        </h1>
        <p className={styles.statusBody}>
          The address may be mistyped, or the page has not been built yet. The
          foundation preview is the only page available in Phase 1.
        </p>
        <Link className={styles.statusAction} href="/">
          Back to the foundation preview
        </Link>
      </div>
    </main>
  );
}
