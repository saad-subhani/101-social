import Link from "next/link";
import { cx } from "@/lib/cx";
import styles from "./CategoryFilter.module.css";

type CategoryFilterProps = {
  /** Accessible name for the filter navigation region. */
  label: string;
  /** Listing route that the filter links return to. */
  basePath: string;
  /** Categories derived only from visible, publishable items. */
  categories: string[];
  activeCategory: string | null;
  totalCount: number;
  counts: Record<string, number>;
  allLabel?: string;
};

/**
 * Server-rendered category filter. Links keep the listing usable without
 * JavaScript, validate category names through the content helpers, and expose
 * the selected option with aria-current.
 */
export function CategoryFilter({
  label,
  basePath,
  categories,
  activeCategory,
  totalCount,
  counts,
  allLabel = "All",
}: CategoryFilterProps) {
  const options = [
    {
      label: allLabel,
      href: basePath,
      active: activeCategory === null,
      count: totalCount,
    },
    ...categories.map((category) => ({
      label: category,
      href: `${basePath}?category=${encodeURIComponent(category)}`,
      active: activeCategory === category,
      count: counts[category] ?? 0,
    })),
  ];

  return (
    <nav
      className={styles.filter}
      aria-label={label}
      data-testid="category-filter"
    >
      <ul className={styles.list}>
        {options.map((option) => (
          <li key={option.label}>
            <Link
              href={option.href}
              className={cx(styles.pill, option.active && styles.pillActive)}
              aria-current={option.active ? "true" : undefined}
              data-category={option.label}
            >
              <span>{option.label}</span>
              <span className={styles.count}>{option.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
