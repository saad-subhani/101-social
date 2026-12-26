import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ClosingCta } from "@/components/routes/ClosingCta/ClosingCta";
import { PreviewStrip } from "@/components/routes/PreviewStrip/PreviewStrip";
import { WorkCard } from "@/components/routes/WorkCard/WorkCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { CategoryFilter } from "@/components/ui/CategoryFilter/CategoryFilter";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import {
  publishedCaseStudies,
  workCategories,
  workPage,
} from "@/content/work";
import { countItemsByCategory } from "@/lib/category";
import styles from "./WorkArchive.module.css";

type WorkArchiveProps = {
  /** Validated category from ?category=; null means show all concepts. */
  activeCategory: string | null;
};

/**
 * Work archive listing. Categories come only from visible published entries,
 * filtering is server-rendered and link-based, and the page keeps a meaningful
 * empty state if no approved work exists.
 */
export function WorkArchive({ activeCategory }: WorkArchiveProps) {
  const totalCount = publishedCaseStudies.length;
  const counts = countItemsByCategory(publishedCaseStudies, workCategories);
  const visibleItems = activeCategory
    ? publishedCaseStudies.filter(
        (caseStudy) => caseStudy.category === activeCategory,
      )
    : publishedCaseStudies;

  return (
    <div className={styles.page} data-page="work-archive">
      <PreviewStrip label={workPage.previewLabel} text={workPage.previewText} />

      <section
        className={styles.hero}
        aria-labelledby="work-title"
        data-section="hero"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Breadcrumbs
              items={[{ label: "Home", href: "/" }, { label: "Work" }]}
            />
            <p className={styles.heroEyebrow}>{workPage.eyebrow}</p>
            <h1 id="work-title" className={styles.heroTitle}>
              {workPage.title}
            </h1>
            <p className={styles.heroLead}>{workPage.summary}</p>
            <p className={styles.heroText}>{workPage.description}</p>
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href="/services" variant="outline">
                Explore services
              </ButtonLink>
            </div>
            <p className={styles.heroNote}>{workPage.heroNote}</p>
          </div>

          <aside
            className={styles.heroPanel}
            aria-label="Archive status"
            data-testid="work-status"
          >
            <p className={styles.panelLabel}>{workPage.panelLabel}</p>
            <p className={styles.panelCount} data-testid="work-count">
              {String(totalCount).padStart(2, "0")}
            </p>
            <p className={styles.panelTitle}>{workPage.panelTitle}</p>
            <p className={styles.panelText}>{workPage.panelText}</p>
            <p className={styles.panelNote}>{workPage.panelNote}</p>
          </aside>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="work-archive-title"
        data-section="archive"
      >
        <div className={styles.sectionInner}>
          {totalCount > 0 ? (
            <>
              <Reveal>
                <header className={styles.sectionHeader}>
                  <p className={styles.eyebrow}>
                    {activeCategory
                      ? workPage.filteredEyebrow
                      : workPage.allEyebrow}
                  </p>
                  <h2 id="work-archive-title" className={styles.sectionTitle}>
                    {activeCategory ?? workPage.allTitle}
                  </h2>
                  <p className={styles.sectionLead}>
                    {activeCategory
                      ? workPage.filteredLead
                      : workPage.allLead}
                  </p>
                </header>
              </Reveal>

              <Reveal>
                <div className={styles.filterBar}>
                  <p
                    className={styles.resultsMeta}
                    data-testid="work-results-count"
                  >
                    Showing {visibleItems.length} of {totalCount}{" "}
                    {totalCount === 1 ? "concept" : "concepts"}
                  </p>
                  <CategoryFilter
                    label={workPage.filterLabel}
                    basePath="/work"
                    categories={workCategories}
                    activeCategory={activeCategory}
                    totalCount={totalCount}
                    counts={counts}
                  />
                </div>
              </Reveal>

              {visibleItems.length > 0 ? (
                <div className={styles.grid} data-testid="work-grid">
                  {visibleItems.map((caseStudy, index) => (
                    <Reveal
                      className={styles.cardReveal}
                      delay={Math.min(index * 70, 280)}
                      key={caseStudy.slug}
                    >
                      <WorkCard caseStudy={caseStudy} />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <EmptyState
                  eyebrow="Filtered archive"
                  title={workPage.filteredEmpty.title}
                  text={workPage.filteredEmpty.text}
                  note={workPage.filteredEmpty.note}
                  actions={[
                    {
                      href: "/work",
                      label: "Show all concepts",
                      variant: "outline",
                    },
                  ]}
                  testId="work-empty"
                />
              )}

              <Reveal>
                <p className={styles.archiveNote} data-testid="work-honesty-note">
                  {workPage.illustrativeNote}
                </p>
              </Reveal>
            </>
          ) : (
            <EmptyState
              eyebrow={workPage.allEyebrow}
              title={workPage.empty.title}
              text={workPage.empty.text}
              note={workPage.empty.note}
              actions={[
                { href: "/contact", label: "Start a campaign" },
                {
                  href: "/services",
                  label: "Explore services",
                  variant: "outline",
                },
              ]}
              testId="work-empty"
            />
          )}
        </div>
      </section>

      <ClosingCta
        eyebrow={workPage.closing.eyebrow}
        title={workPage.closing.title}
        text={workPage.closing.text}
        primary={{
          href: workPage.closing.primaryHref,
          label: workPage.closing.primaryLabel,
        }}
        secondary={{
          href: workPage.closing.secondaryHref,
          label: workPage.closing.secondaryLabel,
        }}
        note={workPage.closing.note}
      />
    </div>
  );
}
