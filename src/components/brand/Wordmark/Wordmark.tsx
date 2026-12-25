import styles from "./Wordmark.module.css";

type WordmarkProps = {
  className?: string;
};

/**
 * Text wordmark with a square citrus signal. The owner-approved logo is still
 * pending, so this stays typographic and original.
 */
export function Wordmark({ className }: WordmarkProps) {
  return (
    <span className={[styles.wordmark, className].filter(Boolean).join(" ")}>
      101 <span className={styles.tail}>Social</span>
      <span className={styles.signal} aria-hidden="true" />
    </span>
  );
}
