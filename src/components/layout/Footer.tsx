"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Noto_Sans } from "next/font/google";
import { motion } from "motion/react";
import { ArrowRight, ArrowUp, ExternalLink, Globe, Mail, Phone } from "lucide-react";
import { SECTION_IDS, SITE_LINKS } from "@/lib/constants";

const notoSans900 = Noto_Sans({
  subsets: ["latin"],
  weight: "900",
  display: "swap",
});

const COMPANY_LINKS = [
  { label: "About Us", href: `#${SECTION_IDS.home}` },
  { label: "Our Solutions", href: `#${SECTION_IDS.solutions}` },
  { label: "Contact Us", href: `#${SECTION_IDS.enquiry}` },
] as const;

const PARTNER_LINKS = [
  { label: "List Your Property", href: `#${SECTION_IDS.enquiry}` },
  { label: "Partnership Process", href: `#${SECTION_IDS.howItWorks}` },
  { label: "Partner Support", href: `#${SECTION_IDS.whyStarlight}` },
] as const;

const TICKER_ITEMS = [
  "Distribution",
  "Bookings",
  "Inventory",
  "Channels",
  "Reservations",
  "Reports",
] as const;

const HEADLINE_WORDS = ["Let's", "grow", "your", "hotel", "together."] as const;

// Approximate horizontal slices (in 0..1200 viewBox) for the 9 letters of STARLIGHT
const LETTER_SLICES = [
  { x: 0, w: 132 }, // S
  { x: 132, w: 128 }, // T
  { x: 260, w: 146 }, // A
  { x: 406, w: 142 }, // R
  { x: 548, w: 118 }, // L
  { x: 666, w: 72 }, // I
  { x: 738, w: 152 }, // G
  { x: 890, w: 152 }, // H
  { x: 1042, w: 158 }, // T
] as const;

const WHATSAPP_PREFILL_MESSAGE =
  "Hello Starlight Hotels, I would like to know about hotel partnership.";

function FooterLink({
  href,
  label,
  external = false,
}: {
  href: string;
  label: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group inline-flex h-[56px] w-full items-center gap-2.5 text-sm text-[#F7F4EE]/85 transition-colors hover:text-[#FFF5D2] focus-visible:text-[#FFF5D2] focus-visible:outline-none"
    >
      <span className="relative inline-flex items-center gap-1.5 whitespace-nowrap">
        <span>{label}</span>
        {external && (
          <ExternalLink
            className="h-3.5 w-3.5 shrink-0 text-[#E8B957]"
            aria-hidden="true"
          />
        )}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#E8B957] transition-transform duration-200 group-hover:scale-x-100 motion-reduce:transition-none"
        />
      </span>
    </a>
  );
}

function FloatingActions({
  whatsappHref,
  hasWhatsappNumber,
  hideForFooterBottom,
}: {
  whatsappHref: string;
  hasWhatsappNumber: boolean;
  hideForFooterBottom: boolean;
}) {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [enquiryInView, setEnquiryInView] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const onVis = () => setIsTabHidden(document.visibilityState === "hidden");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    let rafId: number | null = null;
    const sync = () => {
      rafId = null;
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrolledPastHero(y > window.innerHeight * 0.9);
      setScrollProgress(
        docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0
      );
    };
    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(sync);
      }
    };
    sync();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const enquiryEl = document.getElementById("enquiry");
    if (!enquiryEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setEnquiryInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );

    observer.observe(enquiryEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setMobileMenuOpen(
      document.documentElement.dataset.mobileMenuOpen === "true"
    );

    const handleMenuToggle = (e: Event) => {
      const customEvent = e as CustomEvent<boolean>;
      setMobileMenuOpen(Boolean(customEvent.detail));
    };

    window.addEventListener("starlight:mobile-menu", handleMenuToggle);
    return () =>
      window.removeEventListener("starlight:mobile-menu", handleMenuToggle);
  }, []);

  const hideAll = enquiryInView || mobileMenuOpen || hideForFooterBottom;
  const showBackToTop = scrolledPastHero && !hideAll;
  const showWhatsApp = hasWhatsappNumber && !hideAll;

  if (!showBackToTop && !showWhatsApp) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const ringRadius = 21;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - scrollProgress);

  return (
    <aside
      aria-label="Quick actions"
      className="fixed z-40 flex flex-col items-end gap-3"
      style={{
        bottom: "max(1.25rem, env(safe-area-inset-bottom))",
        right: "max(1.25rem, env(safe-area-inset-right))",
      }}
    >
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#0A0A0A]/85 text-[#F2C76A] shadow-[0_12px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C76A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
        >
          <svg
            viewBox="0 0 48 48"
            className="pointer-events-none absolute inset-0 h-12 w-12 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r={ringRadius}
              fill="none"
              stroke="rgba(213,162,66,0.25)"
              strokeWidth="2"
            />
            <circle
              cx="24"
              cy="24"
              r={ringRadius}
              fill="none"
              stroke="#F2C76A"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
            />
          </svg>
          <ArrowUp className="relative z-10 h-5 w-5" aria-hidden="true" />
        </button>
      )}

      {showWhatsApp && (
        <div className="group relative flex items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none mr-3 hidden lg:inline-flex items-center whitespace-nowrap rounded-full border border-white/15 bg-[#0A0A0A]/92 px-3.5 py-1.5 text-xs font-medium text-[#F7F4EE] opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
          >
            Chat with us
          </span>
          {!reducedMotion && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 h-14 w-14 rounded-full bg-[#25D366]/45"
              style={{
                animation: "wa-float-pulse 6s ease-out infinite",
                animationPlayState: isTabHidden ? "paused" : "running",
              }}
            />
          )}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Starlight Hotels on WhatsApp"
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#22C35E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-7 w-7 fill-current"
              aria-hidden="true"
            >
              <path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.47 1.73 6.41L3.1 28.8l6.56-1.72a12.74 12.74 0 0 0 6.35 1.69h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05a12.72 12.72 0 0 0-9.06-3.72Zm7.46 18.2c-.31.88-1.82 1.68-2.53 1.78-.65.1-1.48.14-2.39-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.47-6.47-5.72-.19-.25-1.54-2.05-1.54-3.91 0-1.86.97-2.77 1.32-3.15.35-.38.76-.48 1.01-.48.25 0 .51.01.73.02.23.01.55-.09.86.66.31.76 1.08 2.63 1.17 2.82.1.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.51-.31.85-.19.35.13 2.21 1.04 2.59 1.23.38.19.63.29.72.44.1.16.1.92-.21 1.8Z" />
            </svg>
          </a>
        </div>
      )}
      <style>{`
        @keyframes wa-float-pulse {
          0% { transform: scale(1); opacity: 0.65; }
          25% { transform: scale(1.36); opacity: 0; }
          100% { transform: scale(1.36); opacity: 0; }
        }
      `}</style>
    </aside>
  );
}

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkBottomRef = useRef<HTMLDivElement | null>(null);
  const wordmarkBoxRef = useRef<HTMLDivElement | null>(null);

  const [currentYear, setCurrentYear] = useState<number>(2026);
  const [hasEntered, setHasEntered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [hideFloatingForBottom, setHideFloatingForBottom] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({
    x: 50,
    y: 50,
    active: false,
  });

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEntered(true);
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideFloatingForBottom(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    onVisibilityChange();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const whatsappDigits = rawNumber.replace(/\D/g, "");
  const hasWhatsappNumber = whatsappDigits.length >= 8;
  const whatsappHref = hasWhatsappNumber
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        WHATSAPP_PREFILL_MESSAGE
      )}`
    : "#enquiry";

  const platformLinks = SITE_LINKS.platform.filter((l) => l.href.trim() !== "");
  const legalLinks = SITE_LINKS.legal.filter((l) => l.href.trim() !== "");
  const socialLinks = SITE_LINKS.socials.filter((l) => l.href.trim() !== "");
  const hasContactInfo =
    SITE_LINKS.contact.phone.trim() !== "" ||
    SITE_LINKS.contact.email.trim() !== "" ||
    SITE_LINKS.contact.address.trim() !== "";

  const isAnimating = !reducedMotion && isInView && !isTabHidden;
  const playState = isAnimating ? "running" : "paused";

  const handleMagnetMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setMagnet({ x: dx, y: dy });
  };

  const handleWordmarkMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = wordmarkBoxRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <>
      <footer
        ref={footerRef}
        className="relative z-20 w-full overflow-hidden bg-[#0A0A0A] pt-8 pb-8 text-[#F7F4EE] sm:pt-16 sm:pb-10"
      >
        <style>{`
          @keyframes footer-line-pulse {
            0% { transform: translateX(-20%); opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { transform: translateX(520%); opacity: 0; }
          }
          @keyframes footer-ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes footer-wordmark-sweep {
            0% {
              transform: translateX(-320px) skewX(-20deg);
            }
            71.43% {
              transform: translateX(1540px) skewX(-20deg);
            }
            100% {
              transform: translateX(1540px) skewX(-20deg);
            }
          }
        `}</style>

        {/* 1. TOP LINE: Draws from centre outward (0.6s) + bright travelling light */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12"
        >
          <div className="relative h-px w-full overflow-hidden">
            <motion.div
              initial={reducedMotion ? false : { scaleX: 0 }}
              animate={
                reducedMotion || hasEntered ? { scaleX: 1 } : { scaleX: 0 }
              }
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="h-full w-full origin-center bg-gradient-to-r from-transparent via-[#F2C76A]/85 to-transparent"
            />
            {!reducedMotion && hasEntered && (
              <span
                className="absolute inset-y-0 left-0 w-1/5 bg-gradient-to-r from-transparent via-[#FFF5D6] to-transparent"
                style={{
                  animationName: "footer-line-pulse",
                  animationDuration: "4.5s",
                  animationTimingFunction: "ease-in-out",
                  animationIterationCount: "infinite",
                  animationPlayState: playState,
                }}
              />
            )}
          </div>
        </div>

        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* 2. HEADLINE ROW */}
          <div className="mt-12 lg:mt-16">
            <h2 className="max-w-3xl font-serif text-[clamp(2.4rem,5.4vw,4.6rem)] font-medium leading-[1.18] tracking-[-0.02em] text-[#F7F4EE]">
              {HEADLINE_WORDS.map((word, idx) => (
                <span
                  key={word}
                  className="mr-[0.26em] -mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-bottom"
                >
                  <motion.span
                    initial={reducedMotion ? false : { y: "108%" }}
                    animate={
                      reducedMotion || hasEntered
                        ? { y: "0%" }
                        : { y: "108%" }
                    }
                    transition={{
                      duration: 0.55,
                      delay: reducedMotion ? 0 : 0.25 + idx * 0.06,
                      ease: "easeOut",
                    }}
                    className={`inline-block ${
                      word === "together." ? "italic text-[#F2C76A]" : ""
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          {/* 3. LINKS AREA — ROW 1: BRAND + CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-10 lg:mt-14 lg:flex-row lg:items-end">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={
                reducedMotion || hasEntered
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : 0.55,
                ease: "easeOut",
              }}
              className="max-w-md"
            >
              <a
                href={`#${SECTION_IDS.home}`}
                className="inline-flex min-h-[44px] items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C76A] rounded-md"
              >
                <Image
                  src="/starlight-logo.webp"
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 shrink-0 object-contain"
                />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F2C76A]">
                  Starlight Hotels
                </span>
              </a>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F4EE]/75">
                Connecting hotels with travellers through technology-driven
                distribution and booking management.
              </p>
            </motion.div>

            {/* Big Round Gold Button (scales in, magnetic on hover, arrow rotates) */}
            <motion.div
              initial={
                reducedMotion ? false : { scale: 0.88, opacity: 0 }
              }
              animate={
                reducedMotion || hasEntered
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.88, opacity: 0 }
              }
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : 0.5,
                ease: "easeOut",
              }}
              className="shrink-0"
            >
              <a
                href="#enquiry"
                onPointerMove={handleMagnetMove}
                onPointerLeave={() => setMagnet({ x: 0, y: 0 })}
                style={{
                  transform: `translate3d(${magnet.x}px, ${magnet.y}px, 0)`,
                }}
                className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D5A242] via-[#F2C76A] to-[#EBC266] px-8 py-4 text-sm sm:text-base font-semibold text-[#0A0A0A] shadow-[0_14px_34px_rgba(213,162,66,0.28)] transition-[transform,box-shadow] duration-200 hover:shadow-[0_18px_42px_rgba(242,199,106,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF5D2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] motion-reduce:transition-none"
              >
                <span>Become a Partner</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45 motion-reduce:transition-none motion-reduce:group-hover:rotate-0"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* 3. LINKS AREA — ROW 2: 4 EQUAL COLUMNS */}
          <div className="footer-links-grid pt-10">
            {/* Column 1: Company */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={
                reducedMotion || hasEntered
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : 0.65,
                ease: "easeOut",
              }}
              className="footer-links-col min-w-0"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] leading-none text-[#E8B957]">
                Company
              </h3>
              <ul className="mt-4">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label} className="h-[56px] flex items-center">
                    <FooterLink href={link.href} label={link.label} />
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Column 2: Hotel Partners */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={
                reducedMotion || hasEntered
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : 0.72,
                ease: "easeOut",
              }}
              className="footer-links-col min-w-0"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] leading-none text-[#E8B957]">
                Hotel Partners
              </h3>
              <ul className="mt-4">
                {PARTNER_LINKS.map((link) => (
                  <li key={link.label} className="h-[56px] flex items-center">
                    <FooterLink href={link.href} label={link.label} />
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Column 3: Talk to Us */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={
                reducedMotion || hasEntered
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : 0.79,
                ease: "easeOut",
              }}
              className="footer-links-col min-w-0"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] leading-none text-[#E8B957]">
                Talk to Us
              </h3>
              <ul className="mt-4">
                {hasWhatsappNumber && (
                  <li className="h-[56px] flex items-center">
                    <FooterLink
                      href={whatsappHref}
                      label="Chat on WhatsApp"
                      external
                    />
                  </li>
                )}
                <li className="h-[56px] flex items-center">
                  <FooterLink href="#enquiry" label="Partnership Enquiry" />
                </li>
                {platformLinks.map((link) => (
                  <li key={link.label} className="h-[56px] flex items-center">
                    <FooterLink
                      href={link.href}
                      label={link.label}
                      external
                    />
                  </li>
                ))}
              </ul>

              {legalLinks.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] leading-none text-[#E8B957]">
                    Legal
                  </h3>
                  <ul className="mt-4">
                    {legalLinks.map((link) => (
                      <li key={link.label} className="h-[56px] flex items-center">
                        <FooterLink href={link.href} label={link.label} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>

            {/* Column 4: Contact Us */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={
                reducedMotion || hasEntered
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 16 }
              }
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : 0.86,
                ease: "easeOut",
              }}
              className="footer-links-col min-w-0"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] leading-none text-[#E8B957]">
                Contact Us
              </h3>
              <ul className="mt-4">
                {SITE_LINKS.contact.websiteHref && (
                  <li className="h-[56px] flex items-center">
                    <a
                      href={SITE_LINKS.contact.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex h-[56px] w-full items-center gap-2.5 text-sm text-[#F7F4EE]/85 transition-colors hover:text-[#FFF5D2] focus-visible:text-[#FFF5D2] focus-visible:outline-none"
                    >
                      <span className="flex w-5 shrink-0 items-center justify-center">
                        <Globe
                          className="h-4 w-4 text-[#E8B957]"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="relative whitespace-nowrap">
                        {SITE_LINKS.contact.websiteLabel}
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#E8B957] transition-transform duration-200 group-hover:scale-x-100 motion-reduce:transition-none"
                        />
                      </span>
                    </a>
                  </li>
                )}

                {SITE_LINKS.contact.email && (
                  <li className="h-[56px] flex items-center">
                    <a
                      href={`mailto:${SITE_LINKS.contact.email}`}
                      className="group inline-flex h-[56px] w-full items-center gap-2.5 text-sm text-[#F7F4EE]/85 transition-colors hover:text-[#FFF5D2] focus-visible:text-[#FFF5D2] focus-visible:outline-none"
                    >
                      <span className="flex w-5 shrink-0 items-center justify-center">
                        <Mail
                          className="h-4 w-4 text-[#E8B957]"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="relative whitespace-nowrap">
                        {SITE_LINKS.contact.email}
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#E8B957] transition-transform duration-200 group-hover:scale-x-100 motion-reduce:transition-none"
                        />
                      </span>
                    </a>
                  </li>
                )}

                {SITE_LINKS.contact.phones.map((item) => (
                  <li key={item.href} className="h-[56px] flex items-center">
                    <a
                      href={item.href}
                      className="group inline-flex h-[56px] w-full items-center gap-2.5 text-sm text-[#F7F4EE]/85 transition-colors hover:text-[#FFF5D2] focus-visible:text-[#FFF5D2] focus-visible:outline-none"
                    >
                      <span className="flex w-5 shrink-0 items-center justify-center">
                        <Phone
                          className="h-4 w-4 text-[#E8B957]"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="flex flex-col justify-center leading-none">
                        <span className="text-[11px] font-semibold tracking-wider text-[#E8B957]/90 whitespace-nowrap">
                          {item.name}
                        </span>
                        <span className="relative mt-1 whitespace-nowrap">
                          {item.display}
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#E8B957] transition-transform duration-200 group-hover:scale-x-100 motion-reduce:transition-none"
                          />
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              {hasContactInfo && (
                <ul className="mt-2 space-y-1">
                  {SITE_LINKS.contact.phone && (
                    <li className="h-[56px] flex items-center">
                      <FooterLink
                        href={`tel:${SITE_LINKS.contact.phone}`}
                        label={SITE_LINKS.contact.phone}
                      />
                    </li>
                  )}
                  {SITE_LINKS.contact.address && (
                    <li className="pt-2 text-sm leading-relaxed text-[#F7F4EE]/75">
                      {SITE_LINKS.contact.address}
                    </li>
                  )}
                </ul>
              )}

              {socialLinks.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center rounded-full border border-[#D5A242]/40 px-4 text-xs font-semibold text-[#F7F4EE]/85 transition-colors hover:border-[#F2C76A] hover:text-[#FFF5D2]"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* 4. SERVICE TICKER */}
        <div
          aria-hidden="true"
          className="group mt-16 overflow-hidden border-y border-white/10 py-5"
        >
          {reducedMotion ? (
            <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-center gap-x-6 gap-y-2 px-5 text-2xl sm:text-3xl font-serif font-medium tracking-wide text-[#F7F4EE]/35">
              {TICKER_ITEMS.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-6">
                  <span>{item}</span>
                  {idx < TICKER_ITEMS.length - 1 && (
                    <span className="h-2 w-2 rotate-45 bg-[#D5A242]/70" />
                  )}
                </span>
              ))}
            </div>
          ) : (
            <div
              className="flex w-max items-center whitespace-nowrap group-hover:[animation-play-state:paused]"
              style={{
                animationName: "footer-ticker",
                animationDuration: "34s",
                animationTimingFunction: "linear",
                animationIterationCount: "infinite",
                animationPlayState: playState,
              }}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="flex items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
                >
                  {TICKER_ITEMS.map((item) => (
                    <span
                      key={`${dup}-${item}`}
                      className="inline-flex items-center gap-8 sm:gap-12"
                    >
                      <span
                        className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-wide text-transparent"
                        style={{
                          WebkitTextStroke: "1px rgba(247, 244, 238, 0.34)",
                        }}
                      >
                        {item}
                      </span>
                      <span className="h-2.5 w-2.5 rotate-45 bg-[#E8B957]" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 5. WORDMARK + 6. BOTTOM BAR */}
        <div
          ref={wordmarkBottomRef}
          className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12"
        >
          <div
            ref={wordmarkBoxRef}
            onPointerMove={handleWordmarkMove}
            onPointerLeave={() =>
              setSpotlight((prev) => ({ ...prev, active: false }))
            }
            className="relative mt-10 w-full select-none overflow-hidden"
          >
            <svg
              role="img"
              aria-label="Starlight Hotels"
              viewBox="0 0 1200 225"
              className={`block h-auto w-full ${notoSans900.className}`}
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient
                  id="starlight-wordmark-gold"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#D5A242" />
                  <stop offset="18%" stopColor="#FBEBB5" />
                  <stop offset="24%" stopColor="#FFF5D6" />
                  <stop offset="38%" stopColor="#F2C76A" />
                  <stop offset="52%" stopColor="#D5A03C" />
                  <stop offset="68%" stopColor="#B8852A" />
                  <stop offset="82%" stopColor="#E8B957" />
                  <stop offset="94%" stopColor="#FFF5D2" />
                  <stop offset="100%" stopColor="#EBC266" />
                </linearGradient>

                <radialGradient
                  id="footer-wordmark-mouse-glow"
                  cx={`${spotlight.x}%`}
                  cy={`${spotlight.y}%`}
                  r="18%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
                  <stop offset="55%" stopColor="#FFF5D6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#FFF5D6" stopOpacity="0" />
                </radialGradient>

                <linearGradient
                  id="footer-wordmark-shine-primary"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>

                <linearGradient
                  id="footer-wordmark-shine-secondary"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                  <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>

                {/* Letter-by-letter vertical rise mask (1.2s total) */}
                <mask id="starlight-letter-rise-mask">
                  <rect width="1200" height="225" fill="black" />
                  {LETTER_SLICES.map((slice, idx) => (
                    <motion.rect
                      key={idx}
                      x={slice.x}
                      width={slice.w + 2}
                      height={225}
                      fill="white"
                      initial={reducedMotion ? false : { y: 225 }}
                      animate={
                        reducedMotion || hasEntered ? { y: 0 } : { y: 225 }
                      }
                      transition={{
                        duration: 0.45,
                        delay: reducedMotion ? 0 : 0.12 + idx * 0.05,
                        ease: "easeOut",
                      }}
                    />
                  ))}
                </mask>

                <clipPath id="footer-starlight-clip">
                  <text
                    x="600"
                    y="192"
                    textAnchor="middle"
                    textLength="1186"
                    lengthAdjust="spacingAndGlyphs"
                    fontSize="204"
                    fontWeight="900"
                    letterSpacing="-0.03em"
                  >
                    STARLIGHT
                  </text>
                </clipPath>
              </defs>

              <g mask="url(#starlight-letter-rise-mask)">
                <text
                  x="600"
                  y="192"
                  textAnchor="middle"
                  textLength="1186"
                  lengthAdjust="spacingAndGlyphs"
                  fontSize="204"
                  fontWeight="900"
                  letterSpacing="-0.03em"
                  fill="url(#starlight-wordmark-gold)"
                >
                  STARLIGHT
                </text>

                {/* Clipped moving light bands + desktop pointer glow */}
                {!reducedMotion && (
                  <g clipPath="url(#footer-starlight-clip)">
                    {spotlight.active && (
                      <rect
                        x="0"
                        y="0"
                        width="1200"
                        height="225"
                        fill="url(#footer-wordmark-mouse-glow)"
                      />
                    )}

                    {hasEntered && (
                      <>
                        {/* Primary 20-deg slanted band (18% width = 216px, 2.5s pass + 1s pause) */}
                        <rect
                          x="0"
                          y="-20"
                          width="216"
                          height="265"
                          fill="url(#footer-wordmark-shine-primary)"
                          style={{
                            animationName: "footer-wordmark-sweep",
                            animationDuration: "3.5s",
                            animationTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                            animationIterationCount: "infinite",
                            animationPlayState: playState,
                          }}
                        />

                        {/* Fainter, narrower second band following 0.3s behind */}
                        <rect
                          x="0"
                          y="-20"
                          width="108"
                          height="265"
                          fill="url(#footer-wordmark-shine-secondary)"
                          style={{
                            animationName: "footer-wordmark-sweep",
                            animationDuration: "3.5s",
                            animationDelay: "0.3s",
                            animationTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                            animationIterationCount: "infinite",
                            animationPlayState: playState,
                          }}
                        />
                      </>
                    )}
                  </g>
                )}
              </g>
            </svg>
          </div>

          {/* 6. BOTTOM BAR */}
          <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
            <p className="text-center text-xs sm:text-sm text-[#F7F4EE]/70 sm:text-left">
              &copy; {currentYear} Starlight Hotels. All Rights Reserved.
            </p>

            <a
              href={`#${SECTION_IDS.home}`}
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#D5A242]/40 bg-white/[0.03] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#F2C76A] transition-colors hover:border-[#F2C76A] hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2C76A]"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
        <style>{`
          .footer-links-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 2rem;
          }
          @media (min-width: 640px) {
            .footer-links-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
            }
          }
          @media (min-width: 1200px) {
            .footer-links-grid {
              grid-template-columns: repeat(4, minmax(0, 1fr));
              gap: 40px;
              align-items: stretch;
            }
            .footer-links-col {
              border-left: 1px solid rgba(255, 255, 255, 0.1);
              padding-left: 32px;
            }
          }
        `}</style>
      </footer>

      <FloatingActions
        whatsappHref={whatsappHref}
        hasWhatsappNumber={hasWhatsappNumber}
        hideForFooterBottom={hideFloatingForBottom}
      />
    </>
  );
}
