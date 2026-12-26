import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import { cx } from "@/lib/cx";
import styles from "./EmptyState.module.css";

type EmptyStateAction = {
  href: string;
  label: string;
  variant?: "primary" | "outline";
};

type EmptyStateProps = {
  eyebrow: string;
  title: string;
  text: string;
  note?: string;
  actions?: EmptyStateAction[];
  testId?: string;
  className?: string;
};

/**
 * Meaningful empty state shared by the Work archive, Insights index and News
 * page. It explains why nothing is listed and offers built internal routes
 * instead of placeholder cards or invented content.
 */
export function EmptyState({
  eyebrow,
  title,
  text,
  note,
  actions = [],
  testId,
  className,
}: EmptyStateProps) {
  return (
    <div className={cx(styles.panel, className)} data-testid={testId}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
      {note ? <p className={styles.note}>{note}</p> : null}
      {actions.length > 0 ? (
        <div className={styles.actions}>
          {actions.map((action) => (
            <ButtonLink
              key={`${action.href}-${action.label}`}
              href={action.href}
              variant={action.variant ?? "primary"}
            >
              {action.label}
            </ButtonLink>
          ))}
        </div>
      ) : null}
    </div>
  );
}
