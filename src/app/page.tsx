import type { CSSProperties } from "react";
import { isConfiguredValue, site } from "@/config/site";
import styles from "./page.module.css";

type Swatch = {
  name: string;
  token: string;
  value: string;
  use: string;
  foreground: string;
};

type ConfigRow = {
  key: string;
  label: string;
  configuredValue: string | null;
};

type ConfigGroup = {
  title: string;
  rows: ConfigRow[];
};

const palette: Swatch[] = [
  {
    name: "Ink",
    token: "--ink",
    value: "#17231F",
    use: "Primary text and dark surfaces",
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
    use: "Raised editorial cards",
    foreground: "var(--ink)",
  },
  {
    name: "Citrus",
    token: "--accent",
    value: "#DDFC67",
    use: "Primary actions and highlights — ink text only",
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

const spacingScale = [
  { label: "3xs · .25rem", width: "0.25rem" },
  { label: "2xs · .5rem", width: "0.5rem" },
  { label: "xs · .75rem", width: "0.75rem" },
  { label: "sm · 1rem", width: "1rem" },
  { label: "md · 1.5rem", width: "1.5rem" },
  { label: "lg · 2rem", width: "2rem" },
  { label: "xl · 3rem", width: "3rem" },
  { label: "2xl · 4rem", width: "4rem" },
  { label: "3xl · 6rem", width: "6rem" },
  { label: "4xl · 8rem", width: "8rem" },
];

const motionTokens = [
  { label: "Micro", value: "160ms · ease-out" },
  { label: "Standard", value: "260ms · custom ease" },
  { label: "Entrance", value: "500–650ms · ease-out" },
  { label: "Stagger", value: "70ms per child" },
];

const stackFacts = [
  { label: "Framework", value: "Next.js App Router" },
  { label: "Language", value: "TypeScript · strict" },
  { label: "Styling", value: "CSS Modules + variables" },
  { label: "Rendering", value: "Server Components first" },
];

function optionalValue(value: string): string | null {
  return isConfiguredValue(value) ? value.trim() : null;
}

const teamValue =
  site.team.length > 0
    ? `${site.team.length} ${site.team.length === 1 ? "member" : "members"}`
    : null;

const configGroups: ConfigGroup[] = [
  {
    title: "Identity",
    rows: [
      {
        key: "origin",
        label: "Website domain",
        configuredValue: optionalValue(site.origin),
      },
      {
        key: "legal-name",
        label: "Legal company name",
        configuredValue: optionalValue(site.legalName),
      },
      {
        key: "tagline",
        label: "Tagline",
        configuredValue: optionalValue(site.tagline),
      },
      {
        key: "founded",
        label: "Founding year",
        configuredValue: optionalValue(site.foundedYear),
      },
      {
        key: "founder",
        label: "Founder",
        configuredValue: optionalValue(site.founder),
      },
      {
        key: "team",
        label: "Team",
        configuredValue: teamValue,
      },
    ],
  },
  {
    title: "Contact",
    rows: [
      {
        key: "email",
        label: "Email",
        configuredValue: optionalValue(site.email),
      },
      {
        key: "phone",
        label: "Phone",
        configuredValue: optionalValue(site.phone),
      },
      {
        key: "whatsapp",
        label: "WhatsApp",
        configuredValue: optionalValue(site.whatsapp),
      },
      {
        key: "location",
        label: "Location",
        configuredValue: optionalValue(site.location),
      },
      {
        key: "address",
        label: "Business address",
        configuredValue: optionalValue(site.address),
      },
    ],
  },
  {
    title: "Social",
    rows: [
      {
        key: "instagram",
        label: "Instagram",
        configuredValue: optionalValue(site.social.instagram),
      },
      {
        key: "tiktok",
        label: "TikTok",
        configuredValue: optionalValue(site.social.tiktok),
      },
      {
        key: "youtube",
        label: "YouTube",
        configuredValue: optionalValue(site.social.youtube),
      },
      {
        key: "linkedin",
        label: "LinkedIn",
        configuredValue: optionalValue(site.social.linkedin),
      },
      {
        key: "facebook",
        label: "Facebook",
        configuredValue: optionalValue(site.social.facebook),
      },
    ],
  },
];

export default function FoundationPreviewPage() {
  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <p className={styles.wordmark}>{site.name}</p>
        <p className={styles.badge}>Phase 1 · Foundation preview</p>
        <p className={styles.badgeQuiet}>Noindex</p>
      </header>

      <main id="main-content">
        <section className={styles.intro} aria-labelledby="foundation-title">
          <p className={styles.eyebrow}>Project foundation</p>
          <h1 id="foundation-title" className={styles.introTitle}>
            A steady base for the {site.name} site.
          </h1>
          <div className={styles.introGrid}>
            <p className={styles.lead}>
              This is a temporary scaffold preview, not the public homepage. It
              confirms the toolchain, proposed tokens, placeholder rules and
              asset baseline before visual design starts in Phase 2.
            </p>
            <dl className={styles.facts}>
              {stackFacts.map((fact) => (
                <div className={styles.fact} key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="palette-title">
          <div className={styles.sectionHead}>
            <span className={styles.sectionIndex} aria-hidden="true">
              01
            </span>
            <h2 id="palette-title" className={styles.sectionTitle}>
              Proposed palette
            </h2>
            <p className={styles.sectionIntro}>
              Starting tokens from the design brief. The finished palette is
              approved with the Phase 2 style frame before components adopt it.
            </p>
          </div>

          <ul className={styles.swatches}>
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
                  <span aria-hidden="true">Aa</span>
                </div>
                <div className={styles.swatchMeta}>
                  <span className={styles.swatchName}>{swatch.name}</span>
                  <span className={styles.swatchValue}>{swatch.value}</span>
                </div>
                <p className={styles.swatchUse}>
                  <code>{swatch.token}</code> · {swatch.use}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="type-title">
          <div className={styles.sectionHead}>
            <span className={styles.sectionIndex} aria-hidden="true">
              02
            </span>
            <h2 id="type-title" className={styles.sectionTitle}>
              Typography scale
            </h2>
            <p className={styles.sectionIntro}>
              Expressive headings, calm body copy and small purposeful labels.
              These specimen lines are draft examples only.
            </p>
          </div>

          <div className={styles.typeGrid}>
            <div className={styles.typeHero}>
              <p className={styles.specLabel}>
                Heading 1 · clamp(2.75rem, 6.6vw, 6.75rem)
              </p>
              <p className={styles.headlineSpecimen}>
                Make culture your next campaign.
              </p>
              <p className={styles.specNote}>
                Draft headline from the brief. Final positioning and copy need
                owner approval before release.
              </p>
            </div>

            <div className={styles.typeStack}>
              <div className={styles.typeRow}>
                <p className={styles.typeMeta}>Heading 2 · fluid display</p>
                <p className={styles.h2Specimen}>
                  Built for clarity, composed for impact.
                </p>
              </div>
              <div className={styles.typeRow}>
                <p className={styles.typeMeta}>Heading 3 · section lead</p>
                <p className={styles.h3Specimen}>
                  Editorial layouts, human stories.
                </p>
              </div>
              <div className={styles.typeRow}>
                <p className={styles.typeMeta}>
                  Body · 1rem–1.125rem · line-height 1.65
                </p>
                <p className={styles.bodySpecimen}>
                  Connect with the right creators, build meaningful content and
                  reach the audiences that matter.
                </p>
              </div>
              <div className={styles.typeRow}>
                <p className={styles.typeMeta}>Label · uppercase</p>
                <p className={styles.labelSpecimen}>Creator partnerships</p>
              </div>
            </div>
          </div>

          <p className={styles.fontNote}>
            Manrope and Inter are proposed, not yet installed. This scaffold
            uses system fallbacks until approved font files are self-hosted in
            Phase 2.
          </p>
        </section>

        <section className={styles.section} aria-labelledby="tokens-title">
          <div className={styles.sectionHead}>
            <span className={styles.sectionIndex} aria-hidden="true">
              03
            </span>
            <h2 id="tokens-title" className={styles.sectionTitle}>
              Spacing, shape & motion
            </h2>
            <p className={styles.sectionIntro}>
              Shared tokens keep layout decisions consistent as sections and
              templates are added. Values shown here are starting proposals.
            </p>
          </div>

          <div className={styles.foundationGrid}>
            <article className={styles.tokenCard}>
              <h3 className={styles.tokenTitle}>Spacing scale</h3>
              <ul className={styles.spaceList}>
                {spacingScale.map((step) => (
                  <li className={styles.spaceRow} key={step.label}>
                    <span className={styles.spaceLabel}>{step.label}</span>
                    <span
                      className={styles.spaceBar}
                      style={{ width: step.width }}
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </article>

            <article className={styles.tokenCard}>
              <h3 className={styles.tokenTitle}>Corner radius</h3>
              <ul className={styles.radiusList}>
                <li className={`${styles.radiusTile} ${styles.radiusSm}`}>
                  8px
                </li>
                <li className={`${styles.radiusTile} ${styles.radiusMd}`}>
                  12px
                </li>
                <li className={`${styles.radiusTile} ${styles.radiusLg}`}>
                  20px
                </li>
                <li className={`${styles.radiusTile} ${styles.radiusPill}`}>
                  Full
                </li>
              </ul>
              <p className={styles.tokenNote}>
                Buttons use 8px. Media and editorial cards stay within 8–12px.
              </p>
            </article>

            <article className={styles.tokenCard}>
              <h3 className={styles.tokenTitle}>Motion tokens</h3>
              <ul className={styles.motionList}>
                {motionTokens.map((motion) => (
                  <li className={styles.motionRow} key={motion.label}>
                    <span className={styles.motionLabel}>{motion.label}</span>
                    <span className={styles.motionValue}>{motion.value}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.tokenNote}>
                Reduced-motion rules are already global. Components will use
                these tokens only where motion clarifies a change.
              </p>
            </article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="config-title">
          <div className={styles.sectionHead}>
            <span className={styles.sectionIndex} aria-hidden="true">
              04
            </span>
            <h2 id="config-title" className={styles.sectionTitle}>
              Site configuration
            </h2>
            <p className={styles.sectionIntro}>
              Unknown business details stay in central config as explicit
              placeholders. No contact, social or schema links are emitted
              until real values are approved.
            </p>
          </div>

          <div className={styles.configGrid}>
            {configGroups.map((group) => (
              <article className={styles.configGroup} key={group.title}>
                <h3 className={styles.configTitle}>{group.title}</h3>
                <dl className={styles.configList}>
                  {group.rows.map((row) => (
                    <div
                      className={styles.configRow}
                      data-testid={`config-${row.key}`}
                      key={row.key}
                    >
                      <dt>{row.label}</dt>
                      <dd
                        className={
                          row.configuredValue
                            ? styles.configValue
                            : styles.configPending
                        }
                      >
                        {row.configuredValue ?? "Pending owner input"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>
          <span className={styles.footerBrand}>{site.name}</span> · Phase 1
          foundation scaffold
        </p>
        <p>
          No approved media, client claims or public contact details appear in
          this preview.
        </p>
      </footer>
    </div>
  );
}
