import styles from "./PreviewStrip.module.css";

type PreviewStripProps = {
  label: string;
  text: string;
};

/**
 * Honest review notice shared by Phase 4 draft templates.
 */
export function PreviewStrip({ label, text }: PreviewStripProps) {
  return (
    <section className={styles.strip} aria-label="Preview notice">
      <div className={styles.inner}>
        <p className={styles.label}>{label}</p>
        <p className={styles.text}>{text}</p>
      </div>
    </section>
  );
}
