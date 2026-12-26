import type { Metadata } from "next";
import Link from "next/link";
import { MediaFrame } from "@/components/media/MediaFrame/MediaFrame";
import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { ArrowRightIcon } from "@/components/ui/Icons";
import {
  aboutStory,
  approachSteps,
  beliefs,
  illustrativeConcepts,
  pillars,
  proposedPlatforms,
  proposedServices,
} from "@/content/home";
import { awards, partners, testimonials } from "@/content/trust";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Creator-led influencer marketing",
  description:
    "101 Social connects brands with the right creators, builds meaningful content and reaches the audiences that matter. Draft homepage — pending owner approval.",
};

// Only owner-approved, published trust entries may ever render. The Phase 3
// collections are empty, so every proof module stays hidden.
const approvedTestimonials = testimonials.filter(
  (item) => item.status === "published",
);
const approvedPartners = partners.filter((item) => item.status === "published");
const approvedAwards = awards.filter((item) => item.status === "published");

export default function HomePage() {
  return (
    <div className={styles.page} data-page="home">
      <section className={styles.previewStrip} aria-label="Preview notice">
        <div className={styles.stripInner}>
          <p className={styles.stripLabel}>Phase 3 · Homepage review</p>
          <p className={styles.stripText}>
            Draft homepage copy for owner review. Work items are labelled
            illustrative concepts, and every media slot remains pending
            approval.
          </p>
        </div>
      </section>

      <section
        className={styles.hero}
        aria-labelledby="home-title"
        data-section="hero"
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>Creator-led campaigns</p>
            <h1 id="home-title" className={styles.heroTitle}>
              Make culture your next campaign.
            </h1>
            <p className={styles.heroLead}>
              Connect with the right creators, build meaningful content and
              reach the audiences that matter.
            </p>
            <div className={styles.heroActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <Link href="/work" className={styles.textLink}>
                <span>Explore our work</span>
                <ArrowRightIcon />
              </Link>
            </div>
            <p className={styles.heroNote}>
              A draft homepage for owner approval. Positioning and copy are not
              final, and inquiry pages are still holding pages.
            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroPortrait}>
              <MediaFrame
                slot="hero-portrait · 4:5"
                label="Creator portrait slot — main feature"
                ratio="portrait"
                art="portrait"
              />
            </div>
            <div className={styles.heroCampaign}>
              <MediaFrame
                slot="hero-campaign · 16:9"
                label="Campaign editorial slot"
                ratio="landscape"
                art="landscape"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="what-we-do-title"
        data-section="what-we-do"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>What we do</p>
              <h2 id="what-we-do-title" className={styles.sectionTitle}>
                Three connected pillars, one clear brief.
              </h2>
              <p className={styles.sectionLead}>
                Creator strategy, content production and performance sit in the
                same conversation — so the idea, the creator mix and the
                measure stay aligned from the start.
              </p>
            </header>
          </Reveal>

          <div className={styles.pillars}>
            {pillars.map((pillar, index) => (
              <Reveal
                className={styles.pillarReveal}
                delay={index * 70}
                key={pillar.id}
              >
                <article className={styles.pillar} data-testid="pillar">
                  <span className={styles.pillarNumber} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarText}>{pillar.description}</p>
                  <Link href={pillar.href} className={styles.textLink}>
                    <span>{pillar.linkLabel}</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            {approvedPartners.length > 0 ? (
              <div
                className={styles.partnerStrip}
                data-testid="approved-partners"
              >
                <p className={styles.platformLabel}>Selected partners</p>
                <ul className={styles.partnerList}>
                  {approvedPartners.map((partner) => (
                    <li key={partner.name}>{partner.name}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <div
                className={styles.platformBlock}
                data-testid="proposed-platforms"
              >
                <div>
                  <p className={styles.platformLabel}>
                    Proposed platform focus — pending confirmation
                  </p>
                  <p className={styles.platformNote}>
                    Plain text only: no platform logos, partnerships or
                    certifications are implied.
                  </p>
                </div>
                <ul className={styles.platformList}>
                  {proposedPlatforms.map((platform) => (
                    <li key={platform.href}>
                      <Link href={platform.href} className={styles.platformLink}>
                        {platform.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="work-title"
        data-section="selected-work"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>Selected work</p>
              <h2 id="work-title" className={styles.sectionTitle}>
                Work shaped for the way people watch.
              </h2>
              <p className={styles.sectionLead}>
                Three illustrative concepts show how we frame a brief, a creator
                mix and a content idea. They are not client campaigns and carry
                no results or metrics.
              </p>
            </header>
          </Reveal>

          <div className={styles.conceptGrid}>
            {illustrativeConcepts.map((concept, index) => (
              <Reveal
                className={cx(
                  styles.conceptReveal,
                  index % 2 === 1 ? styles.conceptOffset : undefined,
                )}
                delay={index * 70}
                key={concept.id}
              >
                <article
                  className={styles.conceptCard}
                  data-testid="illustrative-concept"
                >
                  <MediaFrame
                    slot={concept.media.slot}
                    label={concept.media.label}
                    ratio={concept.media.ratio}
                    art={concept.media.art}
                  />
                  <div className={styles.conceptMeta}>
                    <span className={styles.conceptBadge}>
                      Illustrative concept
                    </span>
                    <span className={styles.conceptCategory}>
                      {concept.category}
                    </span>
                  </div>
                  <h3 className={styles.conceptTitle}>{concept.title}</h3>
                  <p className={styles.conceptObjective}>{concept.objective}</p>
                  <p className={styles.conceptNote}>
                    Capability example only — not a client case.
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className={styles.sectionCta}>
            <ButtonLink href="/work" variant="outline">
              View all work
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.processBand}
        aria-labelledby="process-title"
        data-section="approach"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.processHeader}>
              <div>
                <p className={styles.eyebrowDark}>How 101 Social can help</p>
                <h2 id="process-title" className={styles.darkTitle}>
                  A clear path from brief to learning.
                </h2>
              </div>
              <p className={styles.darkLead}>
                Four working phases keep scope, approvals and reporting visible
                from day one. The phase names and descriptions are draft copy
                awaiting owner approval.
              </p>
            </header>
          </Reveal>

          <div className={styles.processGrid}>
            <Reveal className={styles.processMedia} delay={70}>
              <MediaFrame
                slot="capabilities-strategy · 4:5"
                label="Creator collaboration slot"
                ratio="portrait"
                art="portrait"
              />
            </Reveal>

            <div>
              <ol className={styles.processList} data-testid="process-list">
                {approachSteps.map((step, index) => (
                  <li key={step.title}>
                    <Reveal delay={Math.min(index * 70, 280)}>
                      <div className={styles.processItem}>
                        <span className={styles.processNumber} aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className={styles.processTitle}>{step.title}</h3>
                          <p className={styles.processText}>{step.description}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>

              <Reveal className={styles.processCta} delay={140}>
                <ButtonLink
                  href="/services/process"
                  variant="outline-inverse"
                >
                  Explore our process
                </ButtonLink>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.sectionWhite}
        aria-labelledby="services-title"
        data-section="services"
      >
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.sectionHeader}>
              <p className={styles.eyebrow}>Service discovery</p>
              <h2 id="services-title" className={styles.sectionTitle}>
                Six ways we can help.
              </h2>
              <p className={styles.sectionLead}>
                These are the service areas currently proposed for 101 Social.
                Each card opens a Phase 4 draft service page for review.
              </p>
            </header>
          </Reveal>

          <div className={styles.serviceGrid}>
            {proposedServices.map((service, index) => (
              <Reveal
                className={styles.serviceReveal}
                delay={Math.min(index * 70, 280)}
                key={service.id}
              >
                <article className={styles.serviceCard} data-testid="service-card">
                  <p className={styles.serviceOutcomeLabel}>Outcome</p>
                  <p className={styles.serviceOutcome}>{service.outcome}</p>
                  <h3 className={styles.serviceTitle}>{service.title}</h3>
                  <p className={styles.serviceDescription}>
                    {service.description}
                  </p>
                  <Link href={service.href} className={styles.textLink}>
                    <span>{service.linkLabel}</span>
                    <ArrowRightIcon />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className={styles.pendingNote} data-testid="pending-note">
              Proposed service areas — pending owner confirmation of final
              offerings. Each link opens a Phase 4 draft service page for
              review; no service, price or inquiry channel is live yet.
            </p>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionPaper}
        aria-labelledby="about-title"
        data-section="about"
      >
        <div className={styles.sectionInner}>
          <div className={styles.aboutGrid}>
            <Reveal>
              <div className={styles.aboutIntro}>
                <p className={styles.eyebrow}>About 101 Social</p>
                <h2 id="about-title" className={styles.sectionTitle}>
                  An agency built for the creator era.
                </h2>
                {aboutStory.map((paragraph) => (
                  <p className={styles.aboutText} key={paragraph}>
                    {paragraph}
                  </p>
                ))}
                <p className={styles.aboutNote}>
                  Draft agency story — pending owner approval. Founder, team and
                  location details appear only once confirmed.
                </p>
                <ButtonLink
                  href="/about"
                  variant="outline"
                  className={styles.aboutCta}
                >
                  More about 101 Social
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <ul className={styles.beliefs}>
                {beliefs.map((belief) => (
                  <li className={styles.belief} key={belief.title}>
                    <span className={styles.beliefSignal} aria-hidden="true" />
                    <div>
                      <h3 className={styles.beliefTitle}>{belief.title}</h3>
                      <p className={styles.beliefText}>{belief.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {approvedTestimonials.length > 0 ? (
            <div
              className={styles.trustBlock}
              data-testid="approved-testimonials"
            >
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
              <ul className={styles.awardList}>
                {approvedAwards.map((award) => (
                  <li
                    className={styles.awardItem}
                    key={`${award.title}-${award.year}`}
                  >
                    <span className={styles.awardTitle}>{award.title}</span>
                    <span className={styles.awardMeta}>
                      {award.issuer} · {award.year}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>

      {/* Insights is omitted while no original published articles exist (docs/HOMEPAGE.md §8). */}

      <section
        className={styles.closing}
        aria-labelledby="closing-title"
        data-section="closing-cta"
      >
        <div className={styles.sectionInner}>
          <Reveal className={styles.closingContent}>
            <p className={styles.eyebrow}>Start a conversation</p>
            <h2 id="closing-title" className={styles.closingTitle}>
              Let&apos;s build something worth talking about.
            </h2>
            <p className={styles.closingText}>
              Have a launch, a product or a story that needs the right voices?
              Tell us what you are working on. Creators can apply to join the
              network too.
            </p>
            <div className={styles.closingActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href="/creators" variant="outline">
                Creator application
              </ButtonLink>
            </div>
            <p className={styles.closingNote}>
              Inquiry routes are holding pages for now — no forms and no data
              collection yet.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
