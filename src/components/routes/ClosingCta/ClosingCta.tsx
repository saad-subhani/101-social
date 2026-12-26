import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { Reveal } from "@/components/motion/Reveal/Reveal";
import styles from "./ClosingCta.module.css";

type ClosingCtaProps = {
  eyebrow: string;
  title: string;
  text: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
  note: string;
};

/**
 * Shared closing call to action for Phase 4 draft templates. It repeats the
 * honest preview note so no inquiry route is presented as a live form.
 */
export function ClosingCta({
  eyebrow,
  title,
  text,
  primary,
  secondary,
  note,
}: ClosingCtaProps) {
  return (
    <section
      className={styles.section}
      aria-labelledby="closing-cta-title"
      data-section="closing-cta"
    >
      <div className={styles.inner}>
        <Reveal className={styles.content}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id="closing-cta-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.text}>{text}</p>
          <div className={styles.actions}>
            <ButtonLink href={primary.href}>{primary.label}</ButtonLink>
            <ButtonLink href={secondary.href} variant="outline">
              {secondary.label}
            </ButtonLink>
          </div>
          <p className={styles.note}>{note}</p>
        </Reveal>
      </div>
    </section>
  );
}
