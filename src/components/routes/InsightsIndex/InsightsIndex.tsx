import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ArticleCard } from "@/components/routes/ArticleCard/ArticleCard";
import { ClosingCta } from "@/components/routes/ClosingCta/ClosingCta";
import { PreviewStrip } from "@/components/routes/PreviewStrip/PreviewStrip";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { CategoryFilter } from "@/components/ui/CategoryFilter/CategoryFilter";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import { insightsPage, insightCategories, publishedArticles } from "@/content/insights";
import { countItemsByCategory } from "@/lib/category";
import styles from "./InsightsIndex.module.css";

type InsightsIndexProps = {
  /** Validated category from ?category=; null means show all articles. */
  activeCategory: string | null;
};

/**
 * Insights archive listing. Categories come only from visible published
 * articles, filtering is server-rendered and link-based, and the page keeps a
 * meaningful empty state if no approved writing exists.
 */
export function InsightsIndex({ activeCategory }: InsightsIndexProps) {
  const totalCount = publishedArticles.length;
  const counts = countItemsByCategory(publishedArticles, insightCategories);
  const visibleItems = activeCategory
    ? publishedArticles.filter(
        (article) => article.category === activeCategory,
      )
    : publishedArticles;

  return (
    <div className={styles.page} data-page="insights-index">
      <PreviewStrip label={insightsPage.previewLabel} text={insightsPage.previewText} />

      <section
        className={styles.hero}
        aria-labelledby="insights-title"
        data-section="hero"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "Insights" }]}
            />
            <p className={styles.heroEyebrow}>{insightsPage.eyebrow}</p>
            <h1 id="insights-title" className={styles.heroTitle}>
              {insightsPage.title}
            </h1>
            <p className={styles.heroLead}>{insightsPage.summary}</p>
            <p className={styles.heroText}>{insightsPage.description}</p>
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href="/work" variant="outline">
                Explore the work
              </ButtonLink>
            </div>
            <p className={styles.heroNote}>{insightsPage.heroNote}</p>
          </div>

          <aside
            className={styles.heroPanel}
            aria-label="Reading list status"
            data-testid="insights-status"
          >
            <p className={styles.panelLabel}>{insightsPage.panelLabel}</p>
            <p className={styles.panelCount} data-testid="insights-count">
              {String(totalCount).padStart(2, "0")}
            </p>
            <p className={styles.panelTitle}>{insightsPage.panelTitle}</p>
            <p className={styles.panelText}>{insightsPage.panelText}</p>
            <p className={styles.panelNote}>{insightsPage.panelNote}</p>
          </aside>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="insights-archive-title"
        data-section="archive"
      >
        <div className={styles.sectionInner}>
          {totalCount > 0 ? (
            <>
              <Reveal>
                <header className={styles.sectionHeader}>
                  <p className={styles.eyebrow}>
                    {activeCategory
                      ? insightsPage.filteredEyebrow
                      : insightsPage.allEyebrow}
                  </p>
                  <h2 id="insights-archive-title" className={styles.sectionTitle}>
                    {activeCategory ?? insightsPage.allTitle}
                  </h2>
                  <p className={styles.sectionLead}>
                    {activeCategory
                      ? insightsPage.filteredLead
                      : insightsPage.allLead}
                  </p>
                </header>
              </Reveal>

              <Reveal>
                <div className={styles.filterBar}>
                  <p
                    className={styles.resultsMeta}
                    data-testid="insights-results-count"
                  >
                    Showing {visibleItems.length} of {totalCount}{" "}
                    {totalCount === 1 ? "article" : "articles"}
                  </p>
                  <CategoryFilter
                    label={insightsPage.filterLabel}
                    basePath="/insights"
                    categories={insightCategories}
                    activeCategory={activeCategory}
                    totalCount={totalCount}
                    counts={counts}
                  />
                </div>
              </Reveal>

              {visibleItems.length > 0 ? (
                <div className={styles.grid} data-testid="insights-grid">
                  {visibleItems.map((article, index) => (
                    <Reveal
                      className={styles.cardReveal}
                      delay={Math.min(index * 70, 280)}
                      key={article.slug}
                    >
                      <ArticleCard article={article} />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <EmptyState
                  eyebrow="Filtered insights"
                  title={insightsPage.filteredEmpty.title}
                  text={insightsPage.filteredEmpty.text}
                  note={insightsPage.filteredEmpty.note}
                  actions={[
                    {
                      href: "/insights",
                      label: "Show all articles",
                      variant: "outline",
                    },
                  ]}
                  testId="insights-empty"
                />
              )}
            </>
          ) : (
            <EmptyState
              eyebrow={insightsPage.allEyebrow}
              title={insightsPage.empty.title}
              text={insightsPage.empty.text}
              note={insightsPage.empty.note}
              actions={[
                { href: "/contact", label: "Start a campaign" },
                {
                  href: "/work",
                  label: "Explore the work",
                  variant: "outline",
                },
              ]}
              testId="insights-empty"
            />
          )}
        </div>
      </section>

      <section
        className={styles.newsSection}
        aria-labelledby="insights-news-title"
        data-section="news-crosslink"
        data-testid="news-crosslink"
      >
        <div className={styles.newsInner}>
          <div className={styles.newsCopy}>
            <p className={styles.eyebrow}>{insightsPage.newsEyebrow}</p>
            <h2 id="insights-news-title" className={styles.newsTitle}>
              {insightsPage.newsTitle}
            </h2>
            <p className={styles.newsText}>{insightsPage.newsText}</p>
          </div>
          <ButtonLink href="/news" variant="outline">
            {insightsPage.newsCtaLabel}
          </ButtonLink>
        </div>
      </section>

      <ClosingCta
        eyebrow={insightsPage.closing.eyebrow}
        title={insightsPage.closing.title}
        text={insightsPage.closing.text}
        primary={{
          href: insightsPage.closing.primaryHref,
          label: insightsPage.closing.primaryLabel,
        }}
        secondary={{
          href: insightsPage.closing.secondaryHref,
          label: insightsPage.closing.secondaryLabel,
        }}
        note={insightsPage.closing.note}
      />
    </div>
  );
}
