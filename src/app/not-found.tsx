import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark/Wordmark";
import styles from "./status.module.css";

export default function NotFound() {
  return (
    <main className={styles.statusPage}>
      <div className={styles.statusCard}>
        <Link href="/" className={styles.statusBrand} aria-label="101 Social — home">
          <Wordmark />
        </Link>
        <p className={styles.statusEyebrow}>404 · Off the map</p>
        <h1 className={styles.statusTitle}>
          This page isn&apos;t part of the plan.
        </h1>
        <p className={styles.statusBody}>
          The address may be mistyped, or the page is not part of this preview.
          Draft pages for services, platforms, About, work concepts and
          insights are open for review; inquiry routes remain holding pages
          until later phases.
        </p>
        <div className={styles.statusActions}>
          <Link className={styles.statusAction} href="/">
            Back to the homepage
          </Link>
        </div>
      </div>
    </main>
  );
}
