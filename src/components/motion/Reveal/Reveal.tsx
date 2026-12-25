"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/cx";
import styles from "./Reveal.module.css";

type RevealState = "static" | "pending" | "visible";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * One-shot entrance reveal. The server renders content fully visible; only
 * after hydration are below-fold blocks briefly marked pending and observed.
 * Without JavaScript, or with reduced motion, nothing is hidden.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>("static");

  useEffect(() => {
    const node = nodeRef.current;

    if (!node) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Reduced motion, missing observers and blocks already in view stay in the
    // default visible state. Nothing is hidden without an active observer.
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    if (node.getBoundingClientRect().top < window.innerHeight * 0.9) {
      return;
    }

    const frame = window.requestAnimationFrame(() => setState("pending"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.cancelAnimationFrame(frame);
            setState("visible");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );

    observer.observe(node);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const cappedDelay = Math.min(Math.max(delay, 0), 280);

  return (
    <div
      ref={nodeRef}
      className={cx(styles.reveal, className)}
      data-reveal-state={state}
      style={{ "--reveal-delay": `${cappedDelay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
