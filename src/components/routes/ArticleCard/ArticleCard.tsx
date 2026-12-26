import Link from "next/link";
import { MediaFrame } from "@/components/media/MediaFrame/MediaFrame";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { insightsPage } from "@/content/insights";
import type { Article } from "@/types/content";
import styles from "./ArticleCard.module.css";

type ArticleCardProps = {
  article: Article;
  headingLevel?: "h2" | "h3";
};

/**
 * Archive card for one published original article. Bylines and dates appear
 * only when verified values exist; otherwise the card states plainly that they
 * are unset.
 */
export function ArticleCard({
  article,
  headingLevel = "h2",
}: ArticleCardProps) {
  const Heading = headingLevel;
  const hasMeta = Boolean(article.author || article.publishedAt);
  const metaLine = [article.author, article.publishedAt]
    .filter(Boolean)
    .join(" · ");

  return (
    <article
      className={styles.card}
      data-testid="article-card"
      data-article-slug={article.slug}
    >
      <MediaFrame
        slot={article.cover.slot}
        label={article.cover.label}
        ratio={article.cover.ratio}
        art={article.cover.art}
      />

      <div className={styles.body}>
        <div className={styles.meta}>
          <span className={styles.badge}>Original article</span>
          <span className={styles.category}>{article.category}</span>
        </div>

        <Heading className={styles.title}>{article.title}</Heading>
        <p className={styles.summary}>{article.summary}</p>

        <p className={styles.metaNote}>
          {hasMeta ? metaLine : insightsPage.metaNote}
        </p>

        <Link href={`/insights/${article.slug}`} className={styles.link}>
          <span>Read the draft article</span>
          <ArrowRightIcon />
        </Link>
      </div>
    </article>
  );
}
