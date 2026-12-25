import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MediaFrame } from "@/components/media/MediaFrame/MediaFrame";
import { Reveal } from "@/components/motion/Reveal/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { ArrowRightIcon } from "@/components/ui/Icons";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Visual style frame",
  description:
    "Phase 2 visual style frame for 101 Social: self-hosted typography, palette, components, responsive shell and honest media placeholders. A working preview, not the final homepage.",
};

type PaletteSwatch = {
  name: string;
  token: string;
  value: string;
  use: string;
  foreground: string;
};

const palette: PaletteSwatch[] = [
  {
    name: "Ink",
    token: "--ink",
    value: "#17231F",
    use: "Primary text, dark bands and footer",
    foreground: "var(--paper)",
  },
  {
    name: "Paper",
    token: "--paper",
    value: "#F7F6F0",
    use: "Warm page canvas",
    foreground: "var(--ink)",
  },
  {
    name: "White",
    token: "--white",
    value: "#FFFFFF",
    use: "Raised cards and menus",
    foreground: "var(--ink)",
  },
  {
    name: "Citrus",
    token: "--accent",
    value: "#DDFC67",
    use: "Primary actions and signals — ink text only",
    foreground: "var(--ink)",
  },
  {
    name: "Muted",
    token: "--muted",
    value: "#50605A",
    use: "Secondary copy on light surfaces",
    foreground: "var(--paper)",
  },
  {
    name: "Line",
    token: "--line",
    value: "#D9DED5",
    use: "Borders and separators",
    foreground: "var(--ink)",
  },
  {
    name: "Dark muted",
    token: "--dark-muted",
    value: "#C3CCC3",
    use: "Secondary copy on dark surfaces",
    foreground: "var(--ink)",
  },
  {
    name: "Error",
    token: "--error",
    value: "#A12626",
    use: "Validation and error states",
    foreground: "var(--paper)",
  },
];

const principles = [
  {
    title: "Warm, not loud",
    text: "Paper and forest ink do the heavy lifting. Citrus appears only for actions, markers and small signals.",
  },
  {
    title: "Editorial, not templated",
    text: "Asymmetric grids, generous breathing room and a tight type scale keep every section composed and legible.",
  },
  {
    title: "Human, not hyped",
    text: "Plain language, honest placeholders and motion that clarifies the change instead of performing for attention.",
  },
];

const processSteps = [
  {
    title: "Align on goals",
    text: "Agree the audience, ambition, budget and measures before any outreach begins.",
  },
  {
    title: "Find the right voices",
    text: "Match creators to the brief on audience fit, craft and brand safety.",
  },
  {
    title: "Build and activate",
    text: "Shape the creative, coordinate approvals and launch the work across channels.",
  },
  {
    title: "Learn and optimize",
    text: "Review what resonated, document the learnings and improve what comes next.",
  },
];

const motionRules = [
  { label: "Micro", value: "160ms · hover, focus and taps" },
  { label: "Standard", value: "260ms · menus and drawer" },
  { label: "Entrance", value: "500–650ms · one-shot reveal, 16px max" },
  { label: "Reduced motion", value: "Instant states, no parallax or autoplay" },
];

export default function StyleFramePage() {
  return (
    <div className={styles.page} data-page="style-frame">
      <section className={styles.previewStrip} aria-label="Preview notice">
        <div className={styles.stripInner}>
          <p className={styles.stripLabel}>Phase 2 · Visual style frame</p>
          <p className={styles.stripText}>
            Working design preview — not the final homepage. Every navigation
            link opens an honest holding page for now.
          </p>
        </div>
      </section>

      <section className={styles.hero} aria-labelledby="style-frame-title">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.heroEyebrow}>Creator-led campaigns</p>
            <h1 id="style-frame-title" className={styles.heroTitle}>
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
              Draft hero copy from the brief direction. Headline, support line
              and positioning still need owner sign-off before launch.
            </p>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroPortrait}>
              <MediaFrame
                slot="hero-portrait · 4:5"
                label="Creator portrait slot"
                ratio="portrait"
                art="portrait"
              />
            </div>
            <div className={styles.heroDirectionCard}>
              <p className={styles.directionKicker}>Visual direction</p>
              <p className={styles.directionText}>
                Warm paper, deep forest ink and a single electric citrus signal.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.section}
        aria-labelledby="visual-language-title"
      >
        <div className={styles.sectionInner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Visual language</p>
            <h2 id="visual-language-title" className={styles.sectionTitle}>
              A warm editorial system, built for clarity.
            </h2>
            <p className={styles.sectionLead}>
              Paper, forest ink and one electric citrus signal. Expressive
              Manrope headlines meet calm Inter body copy, with generous space
              and honest media slots.
            </p>
          </header>

          <div className={styles.paletteBlock}>
            <div className={styles.blockHead}>
              <h3 className={styles.blockTitle}>Palette</h3>
              <p className={styles.blockNote}>
                Working tokens in <code>globals.css</code>. Every pair shown here
                is chosen for contrast, with ink text on citrus.
              </p>
            </div>
            <ul className={styles.swatches} data-testid="palette-swatches">
              {palette.map((swatch) => (
                <li className={styles.swatch} key={swatch.token}>
                  <div
                    className={styles.swatchSample}
                    style={
                      {
                        "--swatch-bg": swatch.value,
                        "--swatch-fg": swatch.foreground,
                      } as CSSProperties
                    }
                  >
                    <span className={styles.swatchLetters} aria-hidden="true">
                      Aa
                    </span>
                    <span className={styles.swatchHex}>{swatch.value}</span>
                  </div>
                  <div className={styles.swatchMeta}>
                    <span className={styles.swatchName}>{swatch.name}</span>
                    <code className={styles.swatchToken}>{swatch.token}</code>
                  </div>
                  <p className={styles.swatchUse}>{swatch.use}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.typeBlock}>
            <div className={styles.blockHead}>
              <h3 className={styles.blockTitle}>Typography</h3>
              <p className={styles.blockNote}>
                Manrope for headings and Inter for body, self-hosted as variable
                WOFF2 files under the SIL Open Font License 1.1. No runtime font
                requests.
              </p>
            </div>

            <div className={styles.typeGrid}>
              <div className={styles.typeDisplay}>
                <p className={styles.typeMeta}>Manrope · Display</p>
                <p className={styles.displaySpecimen}>
                  Rooms for better stories.
                </p>
                <p className={styles.typeCredit}>
                  Headings · variable weight 200–800 · Latin subset
                </p>
              </div>
              <div className={styles.typeBody}>
                <p className={styles.typeMeta}>Inter · Body &amp; interface</p>
                <p className={styles.bodySpecimen}>
                  Good partnerships start with a clear brief, the right voice
                  and room for the idea to breathe. Body copy stays calm,
                  readable and direct.
                </p>
                <div className={styles.typeScaleList}>
                  <p className={styles.typeScaleHeading}>
                    Heading 3 · section lead
                  </p>
                  <p className={styles.typeScaleLabel}>
                    Label · uppercase tracking for wayfinding
                  </p>
                </div>
                <p className={styles.typeCredit}>
                  Body · variable weight 100–900 · Latin subset
                </p>
              </div>
            </div>
          </div>

          <Reveal className={styles.principlesWrap}>
            <ul className={styles.principles}>
              {principles.map((principle) => (
                <li className={styles.principle} key={principle.title}>
                  <span className={styles.principleSignal} aria-hidden="true" />
                  <h3 className={styles.principleTitle}>{principle.title}</h3>
                  <p className={styles.principleText}>{principle.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section
        className={styles.sectionAlt}
        aria-labelledby="components-title"
      >
        <div className={styles.sectionInner}>
          <header className={styles.sectionHeader}>
            <p className={styles.eyebrow}>Components &amp; states</p>
            <h2 id="components-title" className={styles.sectionTitle}>
              A small kit with clear rules.
            </h2>
            <p className={styles.sectionLead}>
              Buttons, links, cards and process rows share one radius, one type
              scale and one motion system. Every control keeps a visible focus
              state and a minimum 44px target.
            </p>
          </header>

          <div className={styles.componentGrid}>
            <article className={styles.demoCard}>
              <h3 className={styles.demoTitle}>Buttons &amp; links</h3>
              <p className={styles.demoText}>
                Primary actions use citrus fill with ink text. Secondary actions
                stay quiet with an outline, while inline links rely on
                underline and a small arrow.
              </p>
              <div className={styles.buttonRow}>
                <ButtonLink href="/contact">Start a campaign</ButtonLink>
                <ButtonLink href="/work" variant="outline">
                  Explore our work
                </ButtonLink>
                <Link href="/services" className={styles.textLink}>
                  <span>All services</span>
                  <ArrowRightIcon />
                </Link>
              </div>
              <p className={styles.demoNote}>
                These are live controls: hover, focus and follow them to see the
                real button states and the honest holding pages.
              </p>
            </article>

            <article className={styles.demoCard}>
              <div className={styles.sampleCard}>
                <p className={styles.sampleLabel}>Component sample</p>
                <h3 className={styles.sampleTitle}>
                  Text-forward capability card
                </h3>
                <p className={styles.sampleText}>
                  Copy sits beside the media, never underneath a dark overlay.
                  A short title, one clear description and a single action are
                  enough to introduce a service.
                </p>
                <Link
                  href="/services/influencer-campaigns"
                  className={styles.textLink}
                >
                  <span>Influencer campaigns holding page</span>
                  <ArrowRightIcon />
                </Link>
              </div>
              <p className={styles.demoNote}>
                Sample component only. No client name, metric or case study is
                implied.
              </p>
            </article>
          </div>

          <Reveal className={styles.processWrap}>
            <div className={styles.processBlock}>
              <div className={styles.blockHead}>
                <h3 className={styles.blockTitle}>Process list</h3>
                <p className={styles.blockNote}>
                  Four working phases shown with the proposed type and spacing.
                  The wording is a draft and needs owner approval before launch.
                </p>
              </div>
              <ol className={styles.processList} data-testid="process-list">
                {processSteps.map((step, index) => (
                  <li className={styles.processItem} key={step.title}>
                    <span className={styles.processNumber} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className={styles.processTitle}>{step.title}</h4>
                      <p className={styles.processText}>{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.darkBand} aria-labelledby="media-title">
        <div className={styles.sectionInner}>
          <Reveal>
            <header className={styles.darkHeader}>
              <div>
                <p className={styles.eyebrowDark}>Media &amp; motion</p>
                <h2 id="media-title" className={styles.darkTitle}>
                  Ready for real imagery — honest until it arrives.
                </h2>
              </div>
              <p className={styles.darkLead}>
                Photography, video and partner marks are still pending approval.
                Every media slot keeps its true shape and says so plainly: no
                borrowed imagery, no fake logos and no play button without a
                showreel.
              </p>
            </header>
          </Reveal>

          <div className={styles.mediaGrid} data-testid="media-grid">
            <div className={styles.mediaMain}>
              <Reveal>
                <MediaFrame
                  slot="hero-campaign · 16:9"
                  label="Campaign editorial slot"
                  ratio="landscape"
                  art="landscape"
                />
              </Reveal>
              <Reveal delay={70}>
                <MediaFrame
                  slot="hero-reel-poster · 16:9"
                  label="Showreel poster slot — static, no play control"
                  ratio="landscape"
                  art="reel"
                />
              </Reveal>
            </div>

            <div className={styles.mediaSide}>
              <Reveal delay={140}>
                <MediaFrame
                  slot="capabilities-strategy · 4:5"
                  label="Strategy & creator collaboration slot"
                  ratio="portrait"
                  art="portrait"
                />
              </Reveal>
              <Reveal delay={210}>
                <div className={styles.motionCard}>
                  <p className={styles.motionKicker}>Motion rules</p>
                  <ul className={styles.motionList}>
                    {motionRules.map((rule) => (
                      <li className={styles.motionRow} key={rule.label}>
                        <span className={styles.motionLabel}>
                          {rule.label}
                        </span>
                        <span className={styles.motionValue}>
                          {rule.value}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal>
            <p className={styles.mediaNote}>
              Motion in this preview is limited to a short, single reveal on
              scroll, button feedback and the mobile drawer. Content stays
              visible without JavaScript, and the global reduced-motion rule
              removes transitions.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.closing} aria-labelledby="closing-title">
        <div className={styles.closingInner}>
          <Reveal className={styles.closingContent}>
            <p className={styles.eyebrow}>Closing call to action</p>
            <h2 id="closing-title" className={styles.closingTitle}>
              Let&apos;s build something worth talking about.
            </h2>
            <p className={styles.closingText}>
              A draft closing prompt for the future homepage. Until real forms
              and pages are approved, every button opens a holding page.
            </p>
            <div className={styles.closingActions}>
              <ButtonLink href="/contact">Start a campaign</ButtonLink>
              <ButtonLink href="/creators" variant="outline">
                Creator application
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
