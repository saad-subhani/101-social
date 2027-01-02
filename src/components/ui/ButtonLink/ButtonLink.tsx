import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { ArrowRightIcon } from "../Icons";
import styles from "./ButtonLink.module.css";

type ButtonLinkVariant = "primary" | "outline" | "outline-inverse";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonLinkVariant;
  className?: string;
  arrow?: boolean;
  onClick?: () => void;
};

/**
 * Shared link button. Sizes and colours come from the global tokens so every
 * primary and secondary action keeps a 44px minimum target and visible focus.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  arrow = true,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cx(styles.button, styles[variant], arrow && "social-pill", variant === "outline" && "pill-dark", className)}
      onClick={onClick}
    >
      <span>{children}</span>
      {arrow ? <ArrowRightIcon className={styles.icon} /> : null}
    </Link>
  );
}
