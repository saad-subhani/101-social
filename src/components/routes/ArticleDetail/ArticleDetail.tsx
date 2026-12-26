import { MediaFrame } from "@/components/media/MediaFrame/MediaFrame";
import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ArticleCard } from "@/components/routes/ArticleCard/ArticleCard";
import { ClosingCta } from "@/components/routes/ClosingCta/ClosingCta";
import { PreviewStrip } from "@/components/routes/PreviewStrip/PreviewStrip";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { getRelatedArticles, insightsPage } from "@/content/insights";
import type { Article } from "@/types/content";
import styles from "./ArticleDetail.module.css";

type ArticleDetailProps = {
  article: Article;
};

/**
 * Article detail template for one published original draft. Sections are
 * structured content, bylines and dates render only when verified values
 * exist, the cover stays a pending MediaFrame and external links are omitted.
 */
export function ArticleDetail({ article }: ArticleDetailProps) {
  const related = getRelatedArticles(article);
  const metaLine = [article.author, article.publishedAt]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className={styles.page} data-page="article">
      <PreviewStrip
        label={insightsPage.detail.previewLabel}
        text={insightsPage.detail.previewText}
      />

      <section
        className={styles.hero}
        aria-labelledby="article-title"
        data-section="hero"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Insights", href: "/insights" },
                { label: article.title },
              ]}
            />
            <p className={styles.heroEyebrow}>
              Original article · {article.category}
            </p>
            <h1 id="article-title" className={styles.heroTitle}>
              {article.title}
            </h1>
            <p className={styles.heroLead}>{article.summary}</p>
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href={insightsPage.detail.backHref} variant="outline">
                {insightsPage.detail.backLabel}
              </ButtonLink>
            </div>
            <p className={styles.heroMeta}>
              {metaLine ? metaLine : insightsPage.metaNote}
            </p>
          </div>

          <div className={styles.heroVisual}>
            <MediaFrame
              slot={article.cover.slot}
              label={article.cover.label}
              ratio={article.cover.ratio}
              art={article.cover.art}
            />
          </div>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="article-key-points-title"
        data-section="key-points"
      >
        <div className={styles.keyPointsInner}>
          <Reveal>
            <header className={styles.keyPointsHeader}>
              <p className={styles.eyebrow}>The argument</p>
              <h2
                id="article-key-points-title"
                className={styles.keyPointsTitle}
              >
                {insightsPage.detail.inShortTitle}
              </h2>
            </header>
          </Reveal>
          <Reveal delay={80}>
            <ul
              className={styles.keyPointsList}
              data-testid="article-key-points"
            >
              {article.keyPoints.map((point) => (
                <li className={styles.keyPoint} key={point}>
                  <span className={styles.keyPointMark} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-label={insightsPage.detail.sectionsLabel}
        data-section="article-body"
      >
        <div className={styles.bodyInner}>
          {article.sections.map((section, index) => (
            <Reveal
              className={styles.sectionBlock}
              delay={Math.min(index * 50, 200)}
              key={section.heading}
            >
              <article data-testid="article-section">
                <h2 className={styles.sectionHeading}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p className={styles.paragraph} key={paragraph}>
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className={styles.bulletList}>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            </Reveal>
          ))}

          <p className={styles.draftNote} data-testid="draft-note">
            {insightsPage.detail.draftNote}
          </p>
        </div>
      </section>

      {related.length > 0 ? (
        <section
          className={styles.sectionWhite}
          aria-labelledby="related-articles-title"
          data-section="related"
        >
          <div className={styles.sectionInner}>
            <Reveal>
              <header className={styles.sectionHeader}>
                <p className={styles.eyebrow}>
                  {insightsPage.detail.relatedEyebrow}
                </p>
                <h2 id="related-articles-title" className={styles.sectionTitle}>
                  {insightsPage.detail.relatedTitle}
                </h2>
                <p className={styles.sectionLead}>
                  {insightsPage.detail.relatedLead}
                </p>
              </header>
            </Reveal>

            <div
              className={styles.relatedGrid}
              data-testid="related-articles"
            >
              {related.map((item, index) => (
                <Reveal delay={index * 70} key={item.slug}>
                  <ArticleCard article={item} headingLevel="h3" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ClosingCta
        eyebrow={insightsPage.detail.closing.eyebrow}
        title={insightsPage.detail.closing.title}
        text={insightsPage.detail.closing.text}
        primary={{
          href: insightsPage.detail.closing.primaryHref,
          label: insightsPage.detail.closing.primaryLabel,
        }}
        secondary={{
          href: insightsPage.detail.closing.secondaryHref,
          label: insightsPage.detail.closing.secondaryLabel,
        }}
        note={insightsPage.detail.closing.note}
      />
    </div>
  );
}
