import { MediaFrame } from "@/components/media/MediaFrame/MediaFrame";
import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ClosingCta } from "@/components/routes/ClosingCta/ClosingCta";
import { PreviewStrip } from "@/components/routes/PreviewStrip/PreviewStrip";
import { WorkCard } from "@/components/routes/WorkCard/WorkCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { CheckIcon } from "@/components/ui/Icons";
import { getRelatedCaseStudies, workPage } from "@/content/work";
import type { CaseStudy } from "@/types/content";
import styles from "./CaseStudyDetail.module.css";

type CaseStudyDetailProps = {
  caseStudy: CaseStudy;
};

/**
 * Case-study detail template. Illustrative concepts omit client names, results
 * and metrics; verified cases render client and evidence-referenced metrics
 * only from approved data. Every visual slot is a pending MediaFrame and no
 * player controls are shown.
 */
export function CaseStudyDetail({ caseStudy }: CaseStudyDetailProps) {
  const isIllustrative = caseStudy.type === "illustrative";
  const related = getRelatedCaseStudies(caseStudy);
  const previewText = isIllustrative
    ? `${caseStudy.title} is an original illustrative concept for owner review — not a client case. It carries no client name, results or metrics, and every media slot remains pending approval.`
    : `${caseStudy.title} is a draft client case study for owner review. Client, metrics and media remain pending approval.`;

  return (
    <div className={styles.page} data-page="case-study">
      <PreviewStrip label={workPage.detail.previewLabel} text={previewText} />

      <section
        className={styles.hero}
        aria-labelledby="case-study-title"
        data-section="hero"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Work", href: "/work" },
                { label: caseStudy.title },
              ]}
            />
            <p className={styles.heroEyebrow}>
              {isIllustrative ? "Illustrative concept" : "Client case study"} ·{" "}
              {caseStudy.category}
            </p>
            <h1 id="case-study-title" className={styles.heroTitle}>
              {caseStudy.title}
            </h1>
            <p className={styles.heroLead}>{caseStudy.summary}</p>
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href="/work" variant="outline">
                All work
              </ButtonLink>
            </div>
            {isIllustrative ? (
              <p
                className={styles.heroNote}
                data-testid="illustrative-disclaimer"
              >
                {workPage.detail.illustrativeNote}
              </p>
            ) : (
              <p className={styles.heroNote} data-testid="client-line">
                {workPage.detail.clientLabel}: {caseStudy.client}
              </p>
            )}
          </div>

          <div className={styles.heroVisual}>
            <MediaFrame
              slot={caseStudy.heroMedia.slot}
              label={caseStudy.heroMedia.label}
              ratio={caseStudy.heroMedia.ratio}
              art={caseStudy.heroMedia.art}
            />
          </div>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="objective-title"
        data-section="objective"
      >
        <div className={styles.splitInner}>
          <Reveal>
            <header className={styles.splitHeader}>
              <p className={styles.eyebrow}>01 · Objective</p>
              <h2 id="objective-title" className={styles.splitTitle}>
                {workPage.detail.objectiveTitle}
              </h2>
            </header>
          </Reveal>
          <Reveal delay={80}>
            <div className={styles.prose} data-testid="case-objective">
              <p>{caseStudy.objective}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="approach-title"
        data-section="approach"
      >
        <div className={styles.splitInner}>
          <Reveal>
            <header className={styles.splitHeader}>
              <p className={styles.eyebrow}>02 · Approach</p>
              <h2 id="approach-title" className={styles.splitTitle}>
                {workPage.detail.approachTitle}
              </h2>
            </header>
          </Reveal>
          <Reveal delay={80}>
            <div className={styles.prose} data-testid="case-approach">
              <p>{caseStudy.approach}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.executionBand}
        aria-labelledby="execution-title"
        data-section="execution"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.bandHeader}>
              <div>
                <p className={styles.eyebrowDark}>03 · Execution</p>
                <h2 id="execution-title" className={styles.darkTitle}>
                  {workPage.detail.executionTitle}
                </h2>
              </div>
              <p className={styles.darkLead}>
                {workPage.detail.executionLead}
              </p>
            </header>
          </Reveal>

          <ol className={styles.executionList} data-testid="execution-list">
            {caseStudy.execution.map((step, index) => (
              <li key={step}>
                <Reveal delay={Math.min(index * 70, 280)}>
                  <div className={styles.executionItem}>
                    <span className={styles.executionNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className={styles.executionText}>{step}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {caseStudy.deliverables.length > 0 ? (
        <section
          className={styles.sectionWhite}
          aria-labelledby="deliverables-title"
          data-section="deliverables"
        >
          <div className={styles.sectionInner}>
            <Reveal>
              <header className={styles.sectionHeader}>
                <p className={styles.eyebrow}>04 · Deliverables</p>
                <h2 id="deliverables-title" className={styles.sectionTitle}>
                  {workPage.detail.deliverablesTitle}
                </h2>
                <p className={styles.sectionLead}>
                  {workPage.detail.deliverablesLead}
                </p>
              </header>
            </Reveal>

            <Reveal delay={80}>
              <ul
                className={styles.deliverablesList}
                data-testid="deliverable-list"
              >
                {caseStudy.deliverables.map((item) => (
                  <li className={styles.deliverableItem} key={item}>
                    <span className={styles.deliverableIcon} aria-hidden="true">
                      <CheckIcon />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.smallNote}>
                {workPage.detail.deliverablesNote}
              </p>
            </Reveal>
          </div>
        </section>
      ) : null}

      {caseStudy.galleryMedia.length > 0 ? (
        <section
          className={styles.sectionPaper}
          aria-labelledby="gallery-title"
          data-section="gallery"
        >
          <div className={styles.sectionInner}>
            <Reveal>
              <header className={styles.sectionHeader}>
                <p className={styles.eyebrow}>
                  {workPage.detail.galleryEyebrow}
                </p>
                <h2 id="gallery-title" className={styles.sectionTitle}>
                  {workPage.detail.galleryTitle}
                </h2>
                <p className={styles.sectionLead}>
                  {workPage.detail.galleryLead}
                </p>
              </header>
            </Reveal>

            <div className={styles.galleryGrid} data-testid="gallery-slots">
              {caseStudy.galleryMedia.map((media, index) => (
                <Reveal delay={index * 70} key={media.label}>
                  <MediaFrame
                    slot={media.slot}
                    label={media.label}
                    ratio={media.ratio}
                    art={media.art}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {caseStudy.videoMedia ? (
        <section
          className={styles.sectionWhite}
          aria-labelledby="video-title"
          data-section="video"
        >
          <div className={styles.sectionInner}>
            <div className={styles.videoLayout}>
              <Reveal>
                <header className={styles.videoCopy}>
                  <p className={styles.eyebrow}>
                    {workPage.detail.videoEyebrow}
                  </p>
                  <h2 id="video-title" className={styles.sectionTitle}>
                    {workPage.detail.videoTitle}
                  </h2>
                  <p className={styles.sectionLead}>
                    {workPage.detail.videoLead}
                  </p>
                </header>
              </Reveal>
              <Reveal delay={80}>
                <MediaFrame
                  slot={caseStudy.videoMedia.slot}
                  label={caseStudy.videoMedia.label}
                  ratio={caseStudy.videoMedia.ratio}
                  art={caseStudy.videoMedia.art}
                />
              </Reveal>
            </div>
          </div>
        </section>
      ) : null}

      {caseStudy.type === "verified" && caseStudy.metrics.length > 0 ? (
        <section
          className={styles.sectionPaper}
          aria-labelledby="metrics-title"
          data-section="verified-results"
        >
          <div className={styles.sectionInner}>
            <Reveal>
              <header className={styles.sectionHeader}>
                <p className={styles.eyebrow}>
                  {workPage.detail.verifiedEyebrow}
                </p>
                <h2 id="metrics-title" className={styles.sectionTitle}>
                  {workPage.detail.verifiedTitle}
                </h2>
                <p className={styles.sectionLead}>
                  {workPage.detail.verifiedLead}
                </p>
              </header>
            </Reveal>

            <ul className={styles.metricsList} data-testid="case-metrics">
              {caseStudy.metrics.map((metric) => (
                <li
                  className={styles.metricCard}
                  key={`${metric.label}-${metric.period}`}
                >
                  <p className={styles.metricValue}>{metric.value}</p>
                  <p className={styles.metricLabel}>{metric.label}</p>
                  <p className={styles.metricMeta}>
                    {metric.scope} · {metric.period}
                  </p>
                  <p className={styles.metricMeta}>
                    Evidence: {metric.evidenceRef}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section
          className={styles.sectionPaper}
          aria-labelledby="related-title"
          data-section="related"
        >
          <div className={styles.sectionInner}>
            <Reveal>
              <header className={styles.sectionHeader}>
                <p className={styles.eyebrow}>
                  {workPage.detail.relatedEyebrow}
                </p>
                <h2 id="related-title" className={styles.sectionTitle}>
                  {workPage.detail.relatedTitle}
                </h2>
                <p className={styles.sectionLead}>
                  {workPage.detail.relatedLead}
                </p>
              </header>
            </Reveal>

            <div className={styles.relatedGrid} data-testid="related-work">
              {related.map((item, index) => (
                <Reveal delay={index * 70} key={item.slug}>
                  <WorkCard caseStudy={item} headingLevel="h3" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ClosingCta
        eyebrow={workPage.detail.closing.eyebrow}
        title={workPage.detail.closing.title}
        text={workPage.detail.closing.text}
        primary={{
          href: workPage.detail.closing.primaryHref,
          label: workPage.detail.closing.primaryLabel,
        }}
        secondary={{
          href: workPage.detail.closing.secondaryHref,
          label: workPage.detail.closing.secondaryLabel,
        }}
        note={workPage.detail.closing.note}
      />
    </div>
  );
}
