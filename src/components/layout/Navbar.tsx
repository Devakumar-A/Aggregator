"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { NAV_LINKS, NAVBAR_HEIGHT_PX, SECTION_IDS } from "@/lib/constants";

const PAGE_SECTION_ORDER = [
  SECTION_IDS.home,
  SECTION_IDS.challenges,
  SECTION_IDS.solutions,
  SECTION_IDS.technology,
  SECTION_IDS.howItWorks,
  SECTION_IDS.whyStarlight,
  SECTION_IDS.properties,
  SECTION_IDS.platform,
  SECTION_IDS.partnershipTerms,
  SECTION_IDS.enquiry,
  SECTION_IDS.faq,
] as const;

const NAV_ID_SET = new Set<string>(NAV_LINKS.map((link) => link.id));

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>("");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const scrollLockRef = useRef<{ active: boolean; timer: number | null }>({
    active: false,
    timer: null,
  });

  const getNavbarHeight = useCallback(() => {
    const raw = getComputedStyle(document.documentElement)
      .getPropertyValue("--navbar-height")
      .trim();
    const parsed = Number.parseFloat(raw);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : NAVBAR_HEIGHT_PX;
  }, []);

  const focusSectionHeading = useCallback((targetId: string) => {
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;
    const heading =
      targetEl.querySelector<HTMLElement>("h1, h2, h3") ?? targetEl;
    if (!heading.hasAttribute("tabindex")) {
      heading.setAttribute("tabindex", "-1");
    }
    heading.focus({ preventScroll: true });
  }, []);

  const navigateToSection = useCallback(
    (targetId: string, options?: { updateHash?: boolean; focus?: boolean }) => {
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const navHeight = getNavbarHeight();
      const getTop = () =>
        targetId === SECTION_IDS.home
          ? 0
          : Math.max(
              0,
              targetEl.getBoundingClientRect().top + window.scrollY - navHeight
            );

      // Lock active underline during smooth scroll so intermediate sections never flicker
      if (scrollLockRef.current.timer !== null) {
        window.clearTimeout(scrollLockRef.current.timer);
      }
      scrollLockRef.current.active = true;
      setActiveId(NAV_ID_SET.has(targetId) ? targetId : "");

      if (options?.updateHash !== false) {
        const nextHash = `#${targetId}`;
        if (window.location.hash !== nextHash) {
          window.history.pushState(null, "", nextHash);
        }
      }

      window.scrollTo({
        top: getTop(),
        behavior: reducedMotion ? "auto" : "smooth",
      });

      const finishNavigation = () => {
        scrollLockRef.current.active = false;
        // Re-align once in case late-loading images or sticky transitions shifted layout
        const finalTop = getTop();
        if (Math.abs(window.scrollY - finalTop) > 4) {
          window.scrollTo({ top: finalTop, behavior: "auto" });
        }
        if (options?.focus !== false) {
          focusSectionHeading(targetId);
        }
      };

      if (reducedMotion) {
        window.requestAnimationFrame(finishNavigation);
      } else {
        let settled = false;
        const onScrollEnd = () => {
          if (settled) return;
          settled = true;
          window.removeEventListener("scrollend", onScrollEnd);
          if (scrollLockRef.current.timer !== null) {
            window.clearTimeout(scrollLockRef.current.timer);
            scrollLockRef.current.timer = null;
          }
          finishNavigation();
        };
        window.addEventListener("scrollend", onScrollEnd, { once: true });
        scrollLockRef.current.timer = window.setTimeout(onScrollEnd, 1800);
      }
    },
    [focusSectionHeading, getNavbarHeight]
  );

  const updateIndicator = useCallback((targetId: string | null) => {
    if (!targetId || !navContainerRef.current) {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    const linkEl = linkRefs.current[targetId];
    const containerEl = navContainerRef.current;
    if (!linkEl) {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    const linkRect = linkEl.getBoundingClientRect();
    const containerRect = containerEl.getBoundingClientRect();

    setIndicatorStyle({
      left: linkRect.left - containerRect.left,
      width: linkRect.width,
      opacity: 1,
    });
  }, []);

  useEffect(() => {
    let rafId: number | null = null;
    let cachedNavHeight = getNavbarHeight();

    const syncOnScroll = () => {
      rafId = null;
      const y = window.scrollY;
      const navHeight = cachedNavHeight;
      setIsScrolled(y > 24);

      const challengesEl = document.getElementById(SECTION_IDS.challenges);
      if (challengesEl) {
        setPastHero(challengesEl.getBoundingClientRect().top <= navHeight);
      } else {
        setPastHero(y > window.innerHeight * 0.85);
      }

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const progress = Math.min(100, Math.max(0, (y / docHeight) * 100));
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }

      if (scrollLockRef.current.active) return;

      // Determine active section by position on screen (handles out-of-order menu items)
      const probeY = navHeight + Math.min(220, window.innerHeight * 0.25);
      let currentSectionId = "";

      for (const id of PAGE_SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          currentSectionId = id;
        }
      }

      setActiveId(NAV_ID_SET.has(currentSectionId) ? currentSectionId : "");
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(syncOnScroll);
      }
    };

    const handleResize = () => {
      cachedNavHeight = getNavbarHeight();
      handleScroll();
    };

    syncOnScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [getNavbarHeight]);

  // Unified same-page #id navigation: first click, repeat clicks, direct #id load/refresh, mobile menu unlock
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]'
      );
      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";
      if (href.length <= 1) return;
      const targetId = href.slice(1);
      if (!document.getElementById(targetId)) return;

      e.preventDefault();

      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
        document.body.style.overflow = "";
        window.requestAnimationFrame(() => {
          navigateToSection(targetId, { updateHash: true, focus: true });
        });
      } else {
        navigateToSection(targetId, { updateHash: true, focus: true });
      }
    };

    const handleHashChange = () => {
      const id = window.location.hash.slice(1);
      if (id && document.getElementById(id)) {
        navigateToSection(id, { updateHash: false, focus: true });
      }
    };

    document.addEventListener("click", handleDocumentClick);
    window.addEventListener("hashchange", handleHashChange);

    // Direct load or refresh with #id in URL
    const initialId = window.location.hash.slice(1);
    let initialTimer: number | null = null;
    if (initialId && document.getElementById(initialId)) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          navigateToSection(initialId, { updateHash: false, focus: true });
        });
      });
      initialTimer = window.setTimeout(() => {
        navigateToSection(initialId, { updateHash: false, focus: false });
      }, 350);
    }

    return () => {
      document.removeEventListener("click", handleDocumentClick);
      window.removeEventListener("hashchange", handleHashChange);
      if (initialTimer !== null) window.clearTimeout(initialTimer);
    };
  }, [mobileMenuOpen, navigateToSection]);

  useEffect(() => {
    const targetId = hoveredId ?? (activeId || null);
    updateIndicator(targetId);

    const handleResize = () => updateIndicator(targetId);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [hoveredId, activeId, updateIndicator]);

  useEffect(() => {
    document.documentElement.dataset.mobileMenuOpen = mobileMenuOpen
      ? "true"
      : "false";
    window.dispatchEvent(
      new CustomEvent("starlight:mobile-menu", { detail: mobileMenuOpen })
    );

    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.documentElement.dataset.mobileMenuOpen = "false";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          pastHero
            ? "px-0 pt-0"
            : isScrolled
              ? "px-3 pt-3 sm:px-6 sm:pt-4"
              : "px-0 pt-0"
        }`}
      >
        <div
          className={`relative mx-auto transition-all duration-300 ${
            pastHero
              ? "w-full rounded-none bg-[#0B1529] border-b border-[#E9BC6C]/25 shadow-[0_8px_28px_rgba(7,8,11,0.22)]"
              : isScrolled
                ? "max-w-[1360px] rounded-2xl bg-[#0B1529]/90 backdrop-blur-md shadow-[0_12px_36px_rgba(7,8,11,0.28)] border border-white/15"
                : "max-w-[1440px] bg-transparent border border-transparent"
          }`}
        >
          <div
            className={`mx-auto flex items-center justify-between px-5 sm:px-8 transition-all duration-300 ${
              pastHero ? "h-[82px] max-w-[1672px]" : "h-[72px]"
            }`}
          >
            {/* Brand Wordmark */}
            <a
              href={`#${SECTION_IDS.home}`}
              className="group flex items-center gap-2.5 text-[#F7F4EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AD6A] rounded-sm"
            >
              <Image
                src="/starlight-logo.webp"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 shrink-0 object-contain"
              />
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.12em] uppercase">
                Starlight
              </span>
              <span className="hidden sm:inline-block text-[11px] font-medium tracking-[0.22em] uppercase text-[#F7F4EE]/75">
                Hotels
              </span>
            </a>

            {/* Desktop Navigation (>= 1120px) */}
            <nav
              aria-label="Primary Navigation"
              className="hidden min-[1120px]:flex items-center"
            >
              <div
                ref={navContainerRef}
                className="relative flex items-center gap-7"
                onMouseLeave={() => setHoveredId(null)}
              >
                {NAV_LINKS.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <a
                      key={link.id}
                      ref={(el) => {
                        linkRefs.current[link.id] = el;
                      }}
                      href={link.href}
                      onMouseEnter={() => setHoveredId(link.id)}
                      onFocus={() => setHoveredId(link.id)}
                      onBlur={() => setHoveredId(null)}
                      className={`py-2 text-sm font-medium tracking-[0.02em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AD6A] rounded-sm ${
                        isActive
                          ? "text-white"
                          : "text-white/85 hover:text-white"
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}

                {/* Sliding gold underline */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 h-[2px] rounded-full bg-[#D4AD6A] transition-all duration-300 ease-out"
                  style={{
                    left: `${indicatorStyle.left}px`,
                    width: `${indicatorStyle.width}px`,
                    opacity: indicatorStyle.opacity,
                  }}
                />
              </div>
            </nav>

            {/* Desktop Right Actions (>= 1120px) */}
            <div className="hidden min-[1120px]:flex items-center gap-4">
              {pastHero && (
                <span
                  aria-hidden="true"
                  className="h-5 w-px bg-white/20"
                />
              )}
              <a
                href="#enquiry"
                className="px-3 py-2 text-sm font-medium text-white/90 transition-colors duration-200 hover:text-[#E9BC6C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AD6A] rounded-sm"
              >
                Contact Us
              </a>
              <a
                href="#enquiry"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E9BC6C] px-5 py-2.5 text-sm font-semibold text-[#0B1529] transition-all duration-200 hover:bg-[#FFE2A0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AD6A]"
              >
                <span>Become a Partner</span>
                {pastHero && (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </a>
            </div>

            {/* Mobile / Tablet Menu Button (< 1120px) */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="min-[1120px]:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F7F4EE] transition-colors hover:bg-[#F7F4EE]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AD6A]"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Thin scroll progress line */}
          <div
            aria-hidden="true"
            className={`absolute bottom-0 left-0 right-0 h-[1px] overflow-hidden ${
              pastHero ? "bg-white/15" : "bg-[#F7F4EE]/10"
            }`}
          >
            <div
              className="h-full bg-[#E9BC6C]/65 transition-[width] duration-150 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </div>
      </header>

      {/* Full-screen Dark Menu (< 1120px) */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#07080B] text-[#F7F4EE] min-[1120px]:hidden"
        >
          <div className="flex h-[72px] items-center justify-between px-5 sm:px-8 border-b border-[#F7F4EE]/10">
            <a
              href={`#${SECTION_IDS.home}`}
              onClick={closeMobileMenu}
              className="flex items-center gap-2.5 text-[#F7F4EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AD6A] rounded-sm"
            >
              <Image
                src="/starlight-logo.webp"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 shrink-0 object-contain"
              />
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.12em] uppercase">
                Starlight
              </span>
              <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#F7F4EE]/75">
                Hotels
              </span>
            </a>

            <button
              type="button"
              onClick={closeMobileMenu}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F7F4EE] hover:bg-[#F7F4EE]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AD6A]"
              autoFocus
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile Links"
            className="flex-1 overflow-y-auto px-6 py-10 sm:px-10"
          >
            <ul className="space-y-6">
              {NAV_LINKS.map((link) => (
                <li
                  key={link.id}
                  className="border-b border-[#F7F4EE]/10 pb-5 last:border-b-0"
                >
                  <a
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="group flex items-baseline gap-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AD6A] rounded-sm"
                  >
                    <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#D4AD6A]">
                      {link.number}
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl font-medium text-[#F7F4EE] transition-colors group-hover:text-[#D4AD6A]">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="border-t border-[#F7F4EE]/10 px-6 py-6 sm:px-10 flex flex-col sm:flex-row gap-3">
            <a
              href="#enquiry"
              onClick={closeMobileMenu}
              className="flex-1 inline-flex items-center justify-center rounded-full border border-[#F7F4EE]/25 px-6 py-3.5 text-sm font-semibold text-[#F7F4EE] transition-colors hover:bg-[#F7F4EE]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AD6A]"
            >
              Contact Us
            </a>
            <a
              href="#enquiry"
              onClick={closeMobileMenu}
              className="flex-1 inline-flex items-center justify-center rounded-full bg-[#D4AD6A] px-6 py-3.5 text-sm font-semibold text-[#07080B] transition-colors hover:bg-[#E2C285] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AD6A]"
            >
              Become a Partner
            </a>
          </div>
        </div>
      )}
    </>
  );
}
