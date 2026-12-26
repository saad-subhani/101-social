"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FocusEvent as ReactFocusEvent } from "react";
import { Wordmark } from "@/components/brand/Wordmark/Wordmark";
import { ButtonLink } from "@/components/ui/ButtonLink/ButtonLink";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/ui/Icons";
import {
  contactMenuLinks,
  primaryLinks,
  serviceMenuGroups,
} from "@/config/navigation";
import { cx } from "@/lib/cx";
import styles from "./SiteHeader.module.css";

type DesktopMenu = "services" | "contact" | null;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

export function SiteHeader() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<DesktopMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const contactTriggerRef = useRef<HTMLButtonElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousPathnameRef = useRef(pathname);

  const isServicesSection =
    pathname.startsWith("/services") || pathname.startsWith("/platforms");

  // Close any open layer after client-side navigation. Clicking a link to the
  // current route also closes its menu through the explicit onClick handlers.
  useEffect(() => {
    if (previousPathnameRef.current !== pathname) {
      previousPathnameRef.current = pathname;
      setOpenMenu(null);
      setMobileOpen(false);
    }
  }, [pathname]);

  // Compact sticky header state after a small scroll threshold.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };

    const handleScroll = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  // Desktop disclosures: Escape closes and restores focus; outside press closes.
  useEffect(() => {
    if (!openMenu) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target || !headerRef.current?.contains(target)) {
        setOpenMenu(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      const trigger =
        openMenu === "services"
          ? servicesTriggerRef.current
          : contactTriggerRef.current;

      setOpenMenu(null);
      trigger?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMenu]);

  const closeMobile = useCallback((restoreFocus: boolean) => {
    setMobileOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => menuToggleRef.current?.focus());
    }
  }, []);

  // Mobile drawer: scroll lock, initial focus, focus trap and Escape handling.
  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPaddingRight = body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobile(true);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const drawer = drawerRef.current;
      if (!drawer) {
        return;
      }

      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => {
        if (element.hasAttribute("hidden")) {
          return false;
        }
        if (element.getAttribute("aria-hidden") === "true") {
          return false;
        }
        return element.getClientRects().length > 0;
      });

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !drawer.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !drawer.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPaddingRight;
    };
  }, [mobileOpen, closeMobile]);

  // If the viewport grows into desktop, close overlays so no layer is orphaned.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 64rem)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  const toggleDesktopMenu = (menu: Exclude<DesktopMenu, null>) => {
    setMobileOpen(false);
    setOpenMenu((current) => (current === menu ? null : menu));
  };

  const handleMenuBlur = (event: ReactFocusEvent<HTMLLIElement>) => {
    const next = event.relatedTarget as Node | null;
    if (!next || !event.currentTarget.contains(next)) {
      setOpenMenu(null);
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={styles.header}
        data-scrolled={scrolled ? "true" : "false"}
        data-menu-open={openMenu ?? "none"}
      >
        <div className={styles.bar}>
          <Link
            href="/"
            className={styles.brand}
            aria-label="101 Social — home"
            onClick={() => setOpenMenu(null)}
          >
            <Wordmark className={styles.wordmark} />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary">
            <ul className={styles.navList}>
              <li className={styles.navItem} onBlur={handleMenuBlur}>
                <button
                  ref={servicesTriggerRef}
                  type="button"
                  className={cx(
                    styles.navLink,
                    styles.navTrigger,
                    isServicesSection && styles.navLinkActive,
                  )}
                  aria-expanded={openMenu === "services"}
                  aria-controls="header-services-menu"
                  data-active={isServicesSection ? "true" : "false"}
                  onClick={() => toggleDesktopMenu("services")}
                >
                  Services
                  <ChevronDownIcon
                    className={cx(
                      styles.chevron,
                      openMenu === "services" && styles.chevronOpen,
                    )}
                  />
                </button>

                <div
                  id="header-services-menu"
                  className={styles.megaMenu}
                  hidden={openMenu !== "services"}
                >
                  <div className={styles.megaInner}>
                    <div className={styles.megaIntro}>
                      <p className={styles.megaEyebrow}>Services</p>
                      <p className={styles.megaTitle}>
                        Explore the service areas planned for 101 Social.
                      </p>
                      <p className={styles.megaNote}>
                        Phase 4 draft service pages for owner review. Offerings
                        and scope remain pending confirmation.
                      </p>
                      <Link
                        href="/services"
                        className={styles.megaAllLink}
                        aria-current={pathname === "/services" ? "page" : undefined}
                        onClick={() => setOpenMenu(null)}
                      >
                        All services
                        <ArrowRightIcon />
                      </Link>
                    </div>

                    <div className={styles.megaGroups}>
                      {serviceMenuGroups.map((group) => (
                        <div className={styles.megaGroup} key={group.title}>
                          <p className={styles.megaGroupTitle}>{group.title}</p>
                          <ul className={styles.megaGroupList}>
                            {group.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className={styles.megaLink}
                                  aria-current={
                                    pathname === link.href ? "page" : undefined
                                  }
                                  onClick={() => setOpenMenu(null)}
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </li>

              {primaryLinks.map((link) => {
                const isCurrent = pathname === link.href;
                return (
                  <li className={styles.navItem} key={link.href}>
                    <Link
                      href={link.href}
                      className={cx(
                        styles.navLink,
                        isCurrent && styles.navLinkActive,
                      )}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => setOpenMenu(null)}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}

              <li className={styles.navItem} onBlur={handleMenuBlur}>
                <button
                  ref={contactTriggerRef}
                  type="button"
                  className={cx(
                    styles.navLink,
                    styles.navTrigger,
                    pathname === "/contact" && styles.navLinkActive,
                  )}
                  aria-expanded={openMenu === "contact"}
                  aria-controls="header-contact-menu"
                  onClick={() => toggleDesktopMenu("contact")}
                >
                  Contact
                  <ChevronDownIcon
                    className={cx(
                      styles.chevron,
                      openMenu === "contact" && styles.chevronOpen,
                    )}
                  />
                </button>

                <div
                  id="header-contact-menu"
                  className={styles.contactMenu}
                  hidden={openMenu !== "contact"}
                >
                  <p className={styles.contactEyebrow}>Choose a path</p>
                  <ul className={styles.contactList}>
                    {contactMenuLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={styles.contactLink}
                          aria-current={pathname === link.href ? "page" : undefined}
                          onClick={() => setOpenMenu(null)}
                        >
                          <span className={styles.contactLabel}>{link.label}</span>
                          {link.description ? (
                            <span className={styles.contactDescription}>
                              {link.description}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <p className={styles.contactNote}>
                    Forms open in a later phase. Nothing is collected yet.
                  </p>
                </div>
              </li>
            </ul>
          </nav>

          <div className={styles.actions}>
            <ButtonLink href="/contact" className={styles.headerCta}>
              Start a campaign
            </ButtonLink>
            <button
              ref={menuToggleRef}
              type="button"
              className={styles.menuToggle}
              aria-expanded={mobileOpen}
              aria-controls="mobile-site-menu"
              aria-label="Open menu"
              onClick={() => {
                setOpenMenu(null);
                setMobileOpen(true);
              }}
            >
              <MenuIcon className={styles.menuToggleIcon} />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div
          className={styles.drawerLayer}
          data-testid="mobile-drawer-layer"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeMobile(true);
            }
          }}
        >
          <div
            ref={drawerRef}
            id="mobile-site-menu"
            className={styles.drawer}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            data-testid="mobile-drawer"
          >
            <div className={styles.drawerTop}>
              <Link
                href="/"
                className={styles.drawerBrand}
                aria-label="101 Social — home"
                onClick={() => closeMobile(false)}
              >
                <Wordmark />
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.drawerClose}
                aria-label="Close menu"
                onClick={() => closeMobile(true)}
              >
                <CloseIcon />
                <span>Close</span>
              </button>
            </div>

            <div className={styles.drawerBody}>
              <ButtonLink
                href="/contact"
                className={styles.drawerCta}
                onClick={() => closeMobile(false)}
              >
                Start a campaign
              </ButtonLink>

              <nav aria-label="Mobile navigation">
                <ul className={styles.drawerList}>
                  {primaryLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={cx(
                          styles.drawerPrimaryLink,
                          pathname === link.href && styles.drawerLinkActive,
                        )}
                        aria-current={pathname === link.href ? "page" : undefined}
                        onClick={() => closeMobile(false)}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <details className={styles.drawerDetails}>
                  <summary className={styles.drawerSummary}>
                    Services
                    <ChevronDownIcon className={styles.drawerSummaryIcon} />
                  </summary>
                  <div className={styles.drawerDetailsBody}>
                    <Link
                      href="/services"
                      className={styles.drawerAllLink}
                      aria-current={pathname === "/services" ? "page" : undefined}
                      onClick={() => closeMobile(false)}
                    >
                      All services
                      <ArrowRightIcon />
                    </Link>
                    {serviceMenuGroups.map((group) => (
                      <div className={styles.drawerGroup} key={group.title}>
                        <p className={styles.drawerGroupTitle}>{group.title}</p>
                        <ul>
                          {group.links.map((link) => (
                            <li key={link.href}>
                              <Link
                                href={link.href}
                                className={styles.drawerSubLink}
                                aria-current={
                                  pathname === link.href ? "page" : undefined
                                }
                                onClick={() => closeMobile(false)}
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              </nav>

              <div>
                <p className={styles.drawerSectionTitle}>Start a conversation</p>
                <ul className={styles.drawerContactList}>
                  {contactMenuLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={styles.drawerContactLink}
                        aria-current={pathname === link.href ? "page" : undefined}
                        onClick={() => closeMobile(false)}
                      >
                        <span className={styles.drawerContactLabel}>
                          {link.label}
                        </span>
                        {link.description ? (
                          <span className={styles.drawerContactDescription}>
                            {link.description}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <p className={styles.drawerNote}>
                Phase 4 draft preview. Services, platform and About pages are
                drafts for review; work, insights and inquiry pages are holding
                pages. No forms or personal data collection yet.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
