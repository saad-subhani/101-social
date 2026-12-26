import Link from "next/link";
import type { RoutePreview } from "@/config/route-previews";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { ArrowLeftIcon } from "@/components/ui/Icons";
import styles from "./RouteHoldingPage.module.css";

type RouteHoldingPageProps = {
  preview: RoutePreview;
};

type RelatedAction = {
  href: string;
  label: string;
};

function getRelatedAction(path: RoutePreview["path"]): RelatedAction {
  switch (path) {
    case "/contact":
      return { href: "/creators", label: "Creator application" };
    case "/creators":
    case "/press":
      return { href: "/contact", label: "Brand inquiry" };
  }
}

/**
 * Honest placeholder page for inquiry routes that are linked from the shell
 * but whose forms are not built yet. No data is collected.
 */
export function RouteHoldingPage({ preview }: RouteHoldingPageProps) {
  const relatedAction = getRelatedAction(preview.path);

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeftIcon />
          <span>Back to the homepage</span>
        </Link>

        <header className={styles.header}>
          <div className={styles.statusRow}>
            <span className={styles.statusBadge}>Holding page · Phase 5</span>
            <span className={styles.family}>{preview.family}</span>
          </div>
          <h1 className={styles.title}>{preview.title}</h1>
          <p className={styles.summary}>{preview.summary}</p>
        </header>

        <div className={styles.actions}>
          <ButtonLink href="/" arrow={false}>
            View the homepage
          </ButtonLink>
          <ButtonLink href={relatedAction.href} variant="outline">
            {relatedAction.label}
          </ButtonLink>
        </div>

        <div className={styles.detailGrid}>
          <article className={styles.detailCard}>
            <p className={styles.cardLabel}>What this page will hold</p>
            <p className={styles.cardText}>{preview.planned}</p>
          </article>

          <aside className={styles.statusCard}>
            <p className={styles.statusCardLabel}>Current status</p>
            <dl className={styles.statusList}>
              <div className={styles.statusRowItem}>
                <dt>Route</dt>
                <dd>Reserved · noindex</dd>
              </div>
              <div className={styles.statusRowItem}>
                <dt>Content</dt>
                <dd>Awaiting owner approval</dd>
              </div>
              <div className={styles.statusRowItem}>
                <dt>Forms</dt>
                <dd>Not built — nothing is collected</dd>
              </div>
            </dl>
          </aside>
        </div>

        <p className={styles.note}>
          This page is intentionally unfinished. It keeps the navigation honest
          while reserving the route, and will be replaced in a later approved
          phase.
        </p>
      </div>
    </div>
  );
}
