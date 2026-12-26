import Link from "next/link";
import { MediaFrame } from "@/components/media/MediaFrame/MediaFrame";
import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ClosingCta } from "@/components/routes/ClosingCta/ClosingCta";
import { PreviewStrip } from "@/components/routes/PreviewStrip/PreviewStrip";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { getService, serviceGroups } from "@/content/services";
import type { Platform } from "@/types/content";
import styles from "./PlatformDetail.module.css";

type PlatformDetailProps = {
  platform: Platform;
};

/**
 * Reusable platform detail template. Platform names appear as plain text with
 * an explicit non-affiliation note; no logo, certification or partnership is
 * implied.
 */
export function PlatformDetail({ platform }: PlatformDetailProps) {
  const relatedServices = platform.relatedServiceSlugs.map((slug) =>
    getService(slug),
  );

  return (
    <div className={styles.page} data-page="platform-detail">
      <PreviewStrip
        label="Phase 4 · Platform page review"
        text={`${platform.name} is draft copy for owner review. Format ideas and selection considerations are proposed pending owner confirmation, and no platform partnership or certification is implied.`}
      />

      <section
        className={styles.hero}
        aria-labelledby="platform-title"
        data-section="hero"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: platform.name },
              ]}
            />
            <p className={styles.heroEyebrow}>{platform.eyebrow}</p>
            <h1 id="platform-title" className={styles.heroTitle}>
              {platform.name}
            </h1>
            <p className={styles.heroLead}>{platform.summary}</p>
            <p className={styles.heroText}>{platform.description}</p>
            <p className={styles.disclaimer} data-testid="platform-disclaimer">
              <span className={styles.disclaimerLabel}>Platform note</span>
              {platform.disclaimer}
            </p>
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href="/services" variant="outline">
                All services
              </ButtonLink>
            </div>
            <p className={styles.heroNote}>
              Draft platform page — pending owner confirmation. Formats and
              selection advice adapt to each brief.
            </p>
          </div>

          <div className={styles.heroVisual}>
            <MediaFrame
              slot={platform.heroMedia.slot}
              label={platform.heroMedia.label}
              ratio={platform.heroMedia.ratio}
              art={platform.heroMedia.art}
            />
          </div>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="formats-title"
        data-section="formats"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>Formats under consideration</p>
              <h2 id="formats-title" className={styles.sectionTitle}>
                {platform.formatsTitle}
              </h2>
              <p className={styles.sectionLead}>
                Draft format ideas for how creators could show up on{" "}
                {platform.name}. Final formats follow the brief and the
                creator&apos;s own voice.
              </p>
            </header>
          </Reveal>

          <div className={styles.formatGrid} data-testid="format-grid">
            {platform.formats.map((format, index) => (
              <Reveal
                className={styles.formatReveal}
                delay={index * 70}
                key={format.title}
              >
                <article className={styles.formatCard} data-testid="format-card">
                  <span className={styles.formatNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.formatTitle}>{format.title}</h3>
                  <p className={styles.formatText}>{format.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="considerations-title"
        data-section="considerations"
      >
        <div className={styles.considerationLayout}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>Choosing creators</p>
              <h2 id="considerations-title" className={styles.sectionTitle}>
                What we weigh before recommending a creator.
              </h2>
              <p className={styles.sectionLead}>
                Creator selection on {platform.name} is proposed around fit and
                craft, not follower count alone.
              </p>
            </header>
          </Reveal>

          <Reveal delay={80}>
            <ul
              className={styles.considerationList}
              data-testid="consideration-list"
            >
              {platform.selectionConsiderations.map((consideration) => (
                <li className={styles.considerationItem} key={consideration}>
                  <span className={styles.considerationIcon} aria-hidden="true">
                    <CheckIcon />
                  </span>
                  <span>{consideration}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="related-services-title"
        data-section="related-services"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>Related services</p>
              <h2 id="related-services-title" className={styles.sectionTitle}>
                Where this fits in the wider offer.
              </h2>
              <p className={styles.sectionLead}>
                Proposed service areas that often sit alongside platform
                planning.
              </p>
            </header>
          </Reveal>

          <div className={styles.relatedGrid}>
            {relatedServices.map((service, index) => (
              <Reveal
                className={styles.relatedReveal}
                delay={index * 70}
                key={service.slug}
              >
                <article
                  className={styles.relatedCard}
                  data-testid="related-service-card"
                >
                  <p className={styles.cardLabel}>
                    {serviceGroups[service.group].title}
                  </p>
                  <h3 className={styles.relatedTitle}>{service.title}</h3>
                  <p className={styles.relatedText}>{service.summary}</p>
                  <Link
                    href={`/services/${service.slug}`}
                    className={styles.textLink}
                  >
                    <span>Explore {service.navigationLabel}</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className={styles.pendingNote}>
              Service links open draft service pages. No platform partnership,
              certification or endorsement is implied.
            </p>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="platform-faqs-title"
        data-section="faqs"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>FAQ</p>
              <h2 id="platform-faqs-title" className={styles.sectionTitle}>
                Questions worth asking early.
              </h2>
              <p className={styles.sectionLead}>
                Short answers about the proposed {platform.name} focus. More
                detail is confirmed in a written proposal.
              </p>
            </header>
          </Reveal>

          <div className={styles.faqGrid} data-testid="faq-list">
            {platform.faqs.map((faq, index) => (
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
        text={`Tell us what you are launching and who you want to reach. We will help you find the right place to begin on ${platform.name} or across channels.`}
        primary={{ href: "/contact", label: "Start a campaign" }}
        secondary={{ href: "/services", label: "Explore all services" }}
        note="Draft platform page. Inquiry pages are holding pages for now — no forms or data collection yet."
      />
    </div>
  );
}
