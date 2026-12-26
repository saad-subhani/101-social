import Link from "next/link";
import { MediaFrame } from "@/components/media/MediaFrame/MediaFrame";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { cx } from "@/lib/cx";
import type { CaseStudy } from "@/types/content";
import styles from "./WorkCard.module.css";

type WorkCardProps = {
  caseStudy: CaseStudy;
  headingLevel?: "h2" | "h3";
};

/**
 * Archive card for one published work entry. Illustrative concepts carry an
 * explicit label and no client or metric; verified client cases, when they
 * exist, name the client and link to their evidence-backed detail page.
 */
export function WorkCard({ caseStudy, headingLevel = "h2" }: WorkCardProps) {
  const Heading = headingLevel;
  const isIllustrative = caseStudy.type === "illustrative";

  return (
    <article
      className={styles.card}
      data-testid="work-card"
      data-work-slug={caseStudy.slug}
      data-work-type={caseStudy.type}
    >
      <MediaFrame
        slot={caseStudy.heroMedia.slot}
        label={caseStudy.heroMedia.label}
        ratio={caseStudy.heroMedia.ratio}
        art={caseStudy.heroMedia.art}
      />

      <div className={styles.body}>
        <div className={styles.meta}>
          <span
            className={cx(
              styles.badge,
              !isIllustrative && styles.badgeVerified,
            )}
          >
            {isIllustrative ? "Illustrative concept" : "Client case study"}
          </span>
          <span className={styles.category}>{caseStudy.category}</span>
        </div>

        <Heading className={styles.title}>{caseStudy.title}</Heading>
        <p className={styles.summary}>{caseStudy.summary}</p>

        {isIllustrative ? null : (
          <p className={styles.client}>Client: {caseStudy.client}</p>
        )}

        {isIllustrative ? (
          <p className={styles.note}>
            Capability example only — not a client case.
          </p>
        ) : null}

        <Link href={`/work/${caseStudy.slug}`} className={styles.link}>
          <span>{isIllustrative ? "Review the concept" : "Read the case study"}</span>
          <ArrowRightIcon />
        </Link>
      </div>
    </article>
  );
}
