import Image from "next/image";
import styles from "./Wordmark.module.css";

export function Wordmark({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Image
      src={light ? "/101-social-white.svg" : "/101-social.svg"}
      width={142}
      height={48}
      className={[styles.wordmark, className].filter(Boolean).join(" ")}
      alt="101 Social"
      unoptimized
    />
  );
}
