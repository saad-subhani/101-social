import { MediaFrame } from "@/components/media/MediaFrame/MediaFrame";
import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ClosingCta } from "@/components/routes/ClosingCta/ClosingCta";
import { PreviewStrip } from "@/components/routes/PreviewStrip/PreviewStrip";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs/Breadcrumbs";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { aboutPage } from "@/content/about";
import { awards, partners, testimonials } from "@/content/trust";
import styles from "./AboutPage.module.css";

// Only owner-approved, published trust entries may ever render. The Phase 4
// collections are empty, so partner, testimonial and award modules stay hidden.
const approvedTestimonials = testimonials.filter(
  (item) => item.status === "published",
);
const approvedPartners = partners.filter((item) => item.status === "published");
const approvedAwards = awards.filter((item) => item.status === "published");

/**
 * About template: purpose, beliefs, shared working method, differentiators and
 * honest pending states for team and proof details.
 */
export function AboutPage() {
  return (
    <div className={styles.page} data-page="about">
      <PreviewStrip label={aboutPage.previewLabel} text={aboutPage.previewText} />

      <section
        className={styles.hero}
        aria-labelledby="about-title"
        data-section="hero"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
            <p className={styles.heroEyebrow}>{aboutPage.eyebrow}</p>
            <h1 id="about-title" className={styles.heroTitle}>
              {aboutPage.title}
            </h1>
            <p className={styles.heroLead}>{aboutPage.lead}</p>
            {aboutPage.story.map((paragraph) => (
              <p className={styles.heroText} key={paragraph}>
                {paragraph}
              </p>
            ))}
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href="/services" variant="outline">
                Explore services
              </ButtonLink>
            </div>
            <p className={styles.heroNote}>{aboutPage.heroNote}</p>
          </div>

          <div className={styles.heroVisual}>
            <MediaFrame
              slot={aboutPage.heroMedia.slot}
              label={aboutPage.heroMedia.label}
              ratio={aboutPage.heroMedia.ratio}
              art={aboutPage.heroMedia.art}
            />
          </div>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="purpose-title"
        data-section="purpose"
      >
        <div className={styles.purposeLayout}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>Our purpose</p>
              <h2 id="purpose-title" className={styles.sectionTitle}>
                {aboutPage.purposeTitle}
              </h2>
              <p className={styles.sectionLead}>{aboutPage.purposeLead}</p>
            </header>
          </Reveal>

          <Reveal delay={80}>
            <div className={styles.purposeBody}>
              {aboutPage.purposeParagraphs.map((paragraph) => (
                <p className={styles.purposeText} key={paragraph}>
                  {paragraph}
                </p>
              ))}
              <p
                className={styles.purposeStatement}
                data-testid="purpose-statement"
              >
                {aboutPage.purposeStatement}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="beliefs-title"
        data-section="beliefs"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>Our beliefs</p>
              <h2 id="beliefs-title" className={styles.sectionTitle}>
                {aboutPage.beliefsTitle}
              </h2>
              <p className={styles.sectionLead}>
                Three working beliefs shape how we plan, make and measure
                creator work.
              </p>
            </header>
          </Reveal>

          <ul className={styles.beliefList} data-testid="belief-list">
            {aboutPage.beliefs.map((belief, index) => (
              <li key={belief.title}>
                <Reveal
                  className={styles.beliefReveal}
                  delay={index * 70}
                >
                  <article className={styles.beliefCard} data-testid="belief-item">
                    <span className={styles.beliefSignal} aria-hidden="true" />
                    <h3 className={styles.beliefTitle}>{belief.title}</h3>
                    <p className={styles.beliefText}>{belief.description}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className={styles.approachBand}
        aria-labelledby="approach-title"
        data-section="approach"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.approachHeader}>
              <div>
                <p className={styles.eyebrowDark}>How we work</p>
                <h2 id="approach-title" className={styles.darkTitle}>
                  {aboutPage.approachTitle}
                </h2>
              </div>
              <p className={styles.darkLead}>{aboutPage.approachLead}</p>
            </header>
          </Reveal>

          <ol className={styles.approachList} data-testid="approach-list">
            {aboutPage.approachSteps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={Math.min(index * 70, 280)}>
                  <div className={styles.approachItem}>
                    <span className={styles.approachNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className={styles.approachTitle}>{step.title}</h3>
                      <p className={styles.approachText}>{step.description}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className={styles.approachFooter}>
            <p className={styles.approachNote}>{aboutPage.approachNote}</p>
            <ButtonLink href="/services/process" variant="outline-inverse">
              Explore our process
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="differentiators-title"
        data-section="differentiators"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>What sets us apart</p>
              <h2 id="differentiators-title" className={styles.sectionTitle}>
                {aboutPage.differentiatorsTitle}
              </h2>
              <p className={styles.sectionLead}>
                {aboutPage.differentiatorsLead}
              </p>
            </header>
          </Reveal>

          <div className={styles.differentiatorGrid}>
            {aboutPage.differentiators.map((item, index) => (
              <Reveal
                className={styles.differentiatorReveal}
                delay={index * 70}
                key={item.id}
              >
                <article
                  className={styles.differentiatorCard}
                  data-testid="differentiator-card"
                >
                  <span className={styles.differentiatorNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.differentiatorTitle}>{item.title}</h3>
                  <p className={styles.differentiatorText}>{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="team-title"
        data-section="team"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <div className={styles.teamPanel}>
              <div>
                <p className={styles.eyebrow}>Team &amp; credentials</p>
                <h2 id="team-title" className={styles.teamTitle}>
                  Names appear only when verified.
                </h2>
                <p className={styles.teamText}>{aboutPage.teamNote}</p>
              </div>
              <p className={styles.teamStatus} data-testid="team-status">
                Pending verified details
              </p>
            </div>
          </Reveal>

          {approvedPartners.length > 0 ? (
            <div className={styles.trustBlock} data-testid="approved-partners">
              <h3 className={styles.trustTitle}>Selected partners</h3>
              <ul className={styles.trustList}>
                {approvedPartners.map((partner) => (
                  <li key={partner.name}>{partner.name}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {approvedTestimonials.length > 0 ? (
            <div className={styles.trustBlock} data-testid="approved-testimonials">
              <h3 className={styles.trustTitle}>In partners&apos; words</h3>
              <ul className={styles.testimonialList}>
                {approvedTestimonials.map((item) => (
                  <li key={`${item.attribution}-${item.organization ?? ""}`}>
                    <figure className={styles.testimonial}>
                      <blockquote className={styles.testimonialQuote}>
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                      <figcaption className={styles.testimonialAttribution}>
                        {item.attribution}
                        {item.role ? `, ${item.role}` : ""}
                        {item.organization ? ` · ${item.organization}` : ""}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {approvedAwards.length > 0 ? (
            <div className={styles.trustBlock} data-testid="approved-awards">
              <h3 className={styles.trustTitle}>Recognition</h3>
              <ul className={styles.trustList}>
                {approvedAwards.map((award) => (
                  <li key={`${award.title}-${award.year}`}>
                    {award.title} · {award.issuer} · {award.year}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      <ClosingCta
        eyebrow={aboutPage.closing.eyebrow}
        title={aboutPage.closing.title}
        text={aboutPage.closing.text}
        primary={{
          href: aboutPage.closing.primaryHref,
          label: aboutPage.closing.primaryLabel,
        }}
        secondary={{
          href: aboutPage.closing.secondaryHref,
          label: aboutPage.closing.secondaryLabel,
        }}
        note={aboutPage.closing.note}
      />
    </div>
  );
}
