import Link from "next/link";
import { MediaFrame } from "@/components/media/MediaFrame/MediaFrame";
import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ClosingCta } from "@/components/routes/ClosingCta/ClosingCta";
import { PreviewStrip } from "@/components/routes/PreviewStrip/PreviewStrip";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { platforms } from "@/content/platforms";
import {
  serviceGroupOrder,
  serviceGroups,
  serviceHub,
  services,
} from "@/content/services";
import styles from "./ServiceHub.module.css";

/**
 * Services hub: a connected view of the eight proposed service areas,
 * proposed engagement models and plain-text platform focus.
 */
export function ServiceHub() {
  const groupedServices = serviceGroupOrder.map((group) => ({
    meta: serviceGroups[group],
    items: services.filter((service) => service.group === group),
  }));

  return (
    <div className={styles.page} data-page="services-hub">
      <PreviewStrip label={serviceHub.previewLabel} text={serviceHub.previewText} />

      <section
        className={styles.hero}
        aria-labelledby="hub-title"
        data-section="hero"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: serviceHub.title }]} />
            <p className={styles.heroEyebrow}>{serviceHub.eyebrow}</p>
            <h1 id="hub-title" className={styles.heroTitle}>
              {serviceHub.title}
            </h1>
            <p className={styles.heroLead}>{serviceHub.summary}</p>
            <p className={styles.heroText}>{serviceHub.description}</p>
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href="/services/process" variant="outline">
                See our process
              </ButtonLink>
            </div>
            <p className={styles.heroNote}>{serviceHub.heroNote}</p>
          </div>

          <div className={styles.heroVisual}>
            <MediaFrame
              slot={serviceHub.heroMedia.slot}
              label={serviceHub.heroMedia.label}
              ratio={serviceHub.heroMedia.ratio}
              art={serviceHub.heroMedia.art}
            />
          </div>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="offerings-title"
        data-section="offerings"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>What we do</p>
              <h2 id="offerings-title" className={styles.sectionTitle}>
                {serviceHub.offeringsTitle}
              </h2>
              <p className={styles.sectionLead}>{serviceHub.offeringsLead}</p>
            </header>
          </Reveal>

          <div className={styles.groupList}>
            {groupedServices.map((group, groupIndex) => (
              <div
                className={styles.group}
                data-testid="service-group"
                key={group.meta.id}
              >
                <Reveal>
                  <header className={styles.groupHeader}>
                    <span className={styles.groupNumber} aria-hidden="true">
                      {String(groupIndex + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={styles.groupTitle}>{group.meta.title}</h3>
                      <p className={styles.groupText}>{group.meta.description}</p>
                    </div>
                  </header>
                </Reveal>

                <div className={styles.cardGrid}>
                  {group.items.map((service, index) => (
                    <Reveal
                      className={styles.cardReveal}
                      delay={index * 70}
                      key={service.slug}
                    >
                      <article className={styles.serviceCard} data-testid="service-card">
                        <p className={styles.cardLabel}>{group.meta.title}</p>
                        <h4 className={styles.cardTitle}>{service.title}</h4>
                        <p className={styles.cardText}>{service.summary}</p>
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
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="models-title"
        data-section="engagement-models"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>Ways to work together</p>
              <h2 id="models-title" className={styles.sectionTitle}>
                {serviceHub.modelsTitle}
              </h2>
              <p className={styles.sectionLead}>{serviceHub.modelsLead}</p>
            </header>
          </Reveal>

          <div className={styles.modelGrid}>
            {serviceHub.models.map((model, index) => (
              <Reveal
                className={styles.modelReveal}
                delay={index * 70}
                key={model.id}
              >
                <article className={styles.modelCard} data-testid="engagement-model">
                  <span className={styles.modelNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.modelTitle}>{model.title}</h3>
                  <p className={styles.modelText}>{model.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className={styles.pendingNote} data-testid="models-note">
              {serviceHub.modelsNote}
            </p>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="platforms-title"
        data-section="platform-focus"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>Platform focus</p>
              <h2 id="platforms-title" className={styles.sectionTitle}>
                {serviceHub.platformsTitle}
              </h2>
              <p className={styles.sectionLead}>{serviceHub.platformsLead}</p>
            </header>
          </Reveal>

          <div className={styles.platformGrid}>
            {platforms.map((platform, index) => (
              <Reveal
                className={styles.platformReveal}
                delay={index * 70}
                key={platform.slug}
              >
                <article className={styles.platformCard} data-testid="platform-card">
                  <p className={styles.cardLabel}>{platform.eyebrow}</p>
                  <h3 className={styles.platformName}>{platform.name}</h3>
                  <p className={styles.cardText}>{platform.summary}</p>
                  <Link
                    href={`/platforms/${platform.slug}`}
                    className={styles.textLink}
                  >
                    <span>Explore {platform.name}</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className={styles.pendingNote} data-testid="platforms-note">
              {serviceHub.platformsNote}
            </p>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="hub-faqs-title"
        data-section="faqs"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>FAQ</p>
              <h2 id="hub-faqs-title" className={styles.sectionTitle}>
                {serviceHub.faqsTitle}
              </h2>
              <p className={styles.sectionLead}>{serviceHub.faqsLead}</p>
            </header>
          </Reveal>

          <div className={styles.faqGrid} data-testid="faq-list">
            {serviceHub.faqs.map((faq, index) => (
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
        eyebrow={serviceHub.closing.eyebrow}
        title={serviceHub.closing.title}
        text={serviceHub.closing.text}
        primary={{
          href: serviceHub.closing.primaryHref,
          label: serviceHub.closing.primaryLabel,
        }}
        secondary={{
          href: serviceHub.closing.secondaryHref,
          label: serviceHub.closing.secondaryLabel,
        }}
        note={serviceHub.closing.note}
      />
    </div>
  );
}
