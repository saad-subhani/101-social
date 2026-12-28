import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark/Wordmark";
import { footerGroups } from "@/config/navigation";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.brand} aria-label="101 Social — home">
              <Wordmark light className={styles.wordmark} />
            </Link>
            <p className={styles.statement}>
              Connect with the right creators, build meaningful content and
              reach the audiences that matter.
            </p>
            <p className={styles.previewNote}>
              Phase 5 draft preview. Services, platform, About, work concept,
              insight and news pages are drafts for owner review; inquiry pages
              remain holding pages for now. Contact details, social links and
              legal pages appear only after approval.
            </p>
          </div>

          <nav className={styles.nav} aria-label="Footer">
            {footerGroups.map((group) => (
              <div className={styles.group} key={group.title}>
                <p className={styles.groupTitle}>{group.title}</p>
                <ul className={styles.linkList}>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={styles.link}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>© {currentYear} 101 Social</p>
          <p>Private preview · noindex · No client claims or borrowed media.</p>
        </div>
      </div>
    </footer>
  );
}
