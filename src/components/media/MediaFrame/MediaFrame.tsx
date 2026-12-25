import { cx } from "@/lib/cx";
import styles from "./MediaFrame.module.css";

type MediaRatio = "portrait" | "landscape" | "wide" | "square";
type MediaArt = "portrait" | "landscape" | "reel" | "square";

type MediaFrameProps = {
  /** Manifest slot id (plus descriptive ratio when useful). */
  slot: string;
  /** Human label for the media that will eventually live here. */
  label: string;
  ratio?: MediaRatio;
  art?: MediaArt;
  className?: string;
};

/**
 * Original abstract placeholder for an unapproved media slot. It never imitates
 * photography or a video player and always states that media is pending.
 */
export function MediaFrame({
  slot,
  label,
  ratio = "landscape",
  art = "landscape",
  className,
}: MediaFrameProps) {
  return (
    <figure
      className={cx(styles.frame, className)}
      data-ratio={ratio}
      data-art={art}
      data-media-slot={slot}
    >
      <div className={styles.art} aria-hidden="true">
        <span className={styles.shapePrimary} />
        <span className={styles.shapeSecondary} />
        <span className={styles.shapeDetail} />
        <span className={styles.shapeBar} />
      </div>
      <span className={styles.pending}>Media pending</span>
      <figcaption className={styles.caption}>
        <span className={styles.label}>{label}</span>
        <span className={styles.slot}>{slot}</span>
      </figcaption>
    </figure>
  );
}
