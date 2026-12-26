import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ClosingCta } from "@/components/routes/ClosingCta/ClosingCta";
import { PreviewStrip } from "@/components/routes/PreviewStrip/PreviewStrip";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import { newsPage, publishedNewsUpdates } from "@/content/news";
import styles from "./NewsPage.module.css";

/**
 * News page template. Original announcements render only from the approved,
 * published collection; while it is empty the page keeps a meaningful empty
 * state rather than borrowing coverage or inventing milestones.
 */
export function NewsPage() {
  const updates = publishedNewsUpdates;

  return (
    <div className={styles.page} data-page="news">
      <PreviewStrip label={newsPage.previewLabel} text={newsPage.previewText} />

      <section
        className={styles.hero}
        aria-labelledby="news-title"
        data-section="hero"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "News" }]}
            />
            <p className={styles.heroEyebrow}>{newsPage.eyebrow}</p>
            <h1 id="news-title" className={styles.heroTitle}>
              {newsPage.title}
            </h1>
            <p className={styles.heroLead}>{newsPage.summary}</p>
            <p className={styles.heroText}>{newsPage.description}</p>
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href="/insights" variant="outline">
                Read insights
              </ButtonLink>
            </div>
            <p className={styles.heroNote}>{newsPage.heroNote}</p>
          </div>

          <aside
            className={styles.heroPanel}
            aria-label="Newsroom status"
            data-testid="news-status"
          >
            <p className={styles.panelLabel}>{newsPage.updatesEyebrow}</p>
            <p className={styles.panelCount} data-testid="news-count">
              {String(updates.length).padStart(2, "0")}
            </p>
            <p className={styles.panelTitle}>{newsPage.updatesTitle}</p>
            <p className={styles.panelText}>{newsPage.updatesLead}</p>
            <p className={styles.panelNote}>{newsPage.emptyNote}</p>
          </aside>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="news-updates-title"
        data-section="updates"
      >
        <div className={styles.sectionInner}>
          {updates.length > 0 ? (
            <>
              <Reveal>
                <header className={styles.sectionHeader}>
                  <p className={styles.eyebrow}>{newsPage.updatesEyebrow}</p>
                  <h2 id="news-updates-title" className={styles.sectionTitle}>
                    {newsPage.updatesTitle}
                  </h2>
                  <p className={styles.sectionLead}>
                    {newsPage.updatesLead}
                  </p>
                </header>
              </Reveal>

              <div className={styles.updatesList} data-testid="news-updates">
                {updates.map((update, index) => (
                  <Reveal delay={Math.min(index * 70, 280)} key={update.slug}>
                    <article
                      className={styles.updateCard}
                      data-testid="news-update"
                    >
                      <h3 className={styles.updateTitle}>{update.title}</h3>
                      <p className={styles.updateSummary}>{update.summary}</p>
                      <p className={styles.updateBody}>{update.body}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <Reveal>
              <EmptyState
                eyebrow={newsPage.emptyEyebrow}
                title={newsPage.emptyTitle}
                text={newsPage.emptyText}
                note={newsPage.emptyNote}
                actions={[
                  {
                    href: "/insights",
                    label: "Read draft insights",
                    variant: "outline",
                  },
                  {
                    href: "/press",
                    label: "Press & media",
                    variant: "outline",
                  },
                ]}
                testId="news-empty"
              />
            </Reveal>
          )}
        </div>
      </section>

      <ClosingCta
        eyebrow={newsPage.closing.eyebrow}
        title={newsPage.closing.title}
        text={newsPage.closing.text}
        primary={{
          href: newsPage.closing.primaryHref,
          label: newsPage.closing.primaryLabel,
        }}
        secondary={{
          href: newsPage.closing.secondaryHref,
          label: newsPage.closing.secondaryLabel,
        }}
        note={newsPage.closing.note}
      />
    </div>
  );
}
