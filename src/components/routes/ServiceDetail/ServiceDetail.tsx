import { MediaFrame } from "@/components/media/MediaFrame/MediaFrame";
import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ClosingCta } from "@/components/routes/ClosingCta/ClosingCta";
import { PreviewStrip } from "@/components/routes/PreviewStrip/PreviewStrip";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { CheckIcon } from "@/components/ui/Icons";
import { serviceGroups } from "@/content/services";
import type { Service } from "@/types/content";
import styles from "./ServiceDetail.module.css";

type ServiceDetailProps = {
  service: Service;
};

/**
 * Reusable service detail template. Copy comes from typed content, media is
 * always a pending placeholder and every action points at a built route.
 */
export function ServiceDetail({ service }: ServiceDetailProps) {
  const group = serviceGroups[service.group];
  const outcomesTitle =
    service.outcomesTitle ?? "What this service is built to change.";
  const inclusionsTitle =
    service.inclusionsTitle ?? "What the engagement can include.";
  const inclusionsLead =
    service.inclusionsLead ??
    "Proposed scope for discussion — every engagement is shaped around the brief and confirmed in writing before work starts.";
  const processTitle =
    service.processTitle ?? "A clear path from brief to delivery.";
  const faqsTitle = service.faqsTitle ?? "Questions worth asking early.";

  return (
    <div className={styles.page} data-page="service-detail">
      <PreviewStrip
        label="Phase 4 · Service page review"
        text={`${service.title} is draft copy for owner review. Scope, outcomes and inclusions are proposed pending owner confirmation, and the visual slot remains pending approval.`}
      />

      <section
        className={styles.hero}
        aria-labelledby="service-title"
        data-section="hero"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: service.title },
              ]}
            />
            <p className={styles.heroEyebrow}>Service · {group.title}</p>
            <h1 id="service-title" className={styles.heroTitle}>
              {service.title}
            </h1>
            <p className={styles.heroLead}>{service.summary}</p>
            <p className={styles.heroText}>{service.description}</p>
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href="/services" variant="outline">
                All services
              </ButtonLink>
            </div>
            <p className={styles.heroNote}>
              Draft service page — pending owner confirmation. Scope,
              deliverables, timelines and fees are agreed in writing before work
              starts.
            </p>
          </div>

          <div className={styles.heroVisual}>
            <MediaFrame
              slot={service.heroMedia.slot}
              label={service.heroMedia.label}
              ratio={service.heroMedia.ratio}
              art={service.heroMedia.art}
            />
          </div>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="outcomes-title"
        data-section="outcomes"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>Outcomes</p>
              <h2 id="outcomes-title" className={styles.sectionTitle}>
                {outcomesTitle}
              </h2>
              <p className={styles.sectionLead}>
                What the work is designed to change, agreed before tactics are
                chosen.
              </p>
            </header>
          </Reveal>

          <ol className={styles.outcomeList} data-testid="outcome-list">
            {service.outcomes.map((outcome, index) => (
              <li key={outcome}>
                <Reveal delay={Math.min(index * 70, 280)}>
                  <div className={styles.outcomeItem} data-testid="outcome-item">
                    <span className={styles.outcomeNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className={styles.outcomeText}>{outcome}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="inclusions-title"
        data-section="inclusions"
      >
        <div className={styles.inclusionLayout}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>What&apos;s included</p>
              <h2 id="inclusions-title" className={styles.sectionTitle}>
                {inclusionsTitle}
              </h2>
              <p className={styles.sectionLead}>{inclusionsLead}</p>
            </header>
          </Reveal>

          <Reveal delay={80}>
            <ul className={styles.inclusionList} data-testid="inclusion-list">
              {service.inclusions.map((inclusion) => (
                <li className={styles.inclusionItem} key={inclusion}>
                  <span className={styles.inclusionIcon} aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>{inclusion}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.processBand}
        aria-labelledby="process-title"
        data-section="process"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.processHeader}>
              <div>
                <p className={styles.eyebrowDark}>How it works</p>
                <h2 id="process-title" className={styles.darkTitle}>
                  {processTitle}
                </h2>
              </div>
              <p className={styles.darkLead}>
                Proposed working steps — final scope, timing and
                responsibilities are agreed in writing before work starts.
              </p>
            </header>
          </Reveal>

          <ol className={styles.processList} data-testid="process-list">
            {service.process.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={Math.min(index * 70, 280)}>
                  <div className={styles.processItem}>
                    <span className={styles.processNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={styles.processStepTitle}>{step.title}</h3>
                      <p className={styles.processStepText}>{step.description}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="related-work-title"
        data-section="related-work"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <div className={styles.workEmpty} data-testid="related-work-empty">
              <div>
                <p className={styles.eyebrow}>Related work</p>
                <h2 id="related-work-title" className={styles.workTitle}>
                  Approved work will live here.
                </h2>
                <p className={styles.workText}>
                  No approved case studies are linked to this service yet. Work
                  appears on service pages only after the client, results and
                  media are verified and cleared for publication — we would
                  rather show nothing than invent a client, metric or quote.
                </p>
              </div>
              <ButtonLink href="/work" variant="outline">
                Visit the work archive
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="faqs-title"
        data-section="faqs"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>FAQ</p>
              <h2 id="faqs-title" className={styles.sectionTitle}>
                {faqsTitle}
              </h2>
              <p className={styles.sectionLead}>
                Short answers about the proposed scope. Specific deliverables,
                fees and timelines are confirmed in a written proposal.
              </p>
            </header>
          </Reveal>

          <div className={styles.faqGrid} data-testid="faq-list">
            {service.faqs.map((faq, index) => (
              <Reveal
                className={styles.faqReveal}
                delay={index * 60}
                key={faq.question}
              >
                <article className={styles.faqCard} data-testid="faq-item">
                  <p className={styles.faqIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <div>
                    <h3 className={styles.faqQuestion}>{faq.question}</h3>
                    <p className={styles.faqAnswer}>{faq.answer}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta
        eyebrow="Start a conversation"
        title="Have a brief in mind?"
        text="Tell us what you are launching, who you want to reach and where you are starting from. We will help you find the right place to begin."
        primary={{ href: "/contact", label: "Start a campaign" }}
        secondary={{ href: "/services", label: "Explore all services" }}
        note="Draft service page. Inquiry pages are holding pages for now — no forms or data collection yet."
      />
    </div>
  );
}
