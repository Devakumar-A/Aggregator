"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  FileBarChart2,
  Receipt,
  Tag,
  Wallet,
} from "lucide-react";
import { motion } from "motion/react";

const VALUE_CARDS = [
  {
    title: "Money Comes to You First",
    description: "Guests pay directly at your hotel.",
  },
  {
    title: "Pay on Our Bookings Only",
    description: "No commission on walk-ins or your other bookings.",
  },
  {
    title: "Clear Monthly Report",
    description: "See what Starlight bookings generated.",
  },
] as const;

const CYCLE_CARDS = [
  {
    number: "01",
    title: "Guests Book",
    description: "Travellers reserve on Starlight.",
  },
  {
    number: "02",
    title: "Guests Pay at Hotel",
    description: "Payment is collected at your desk.",
  },
  {
    number: "03",
    title: "Monthly Report",
    description: "We prepare your booking summary.",
  },
  {
    number: "04",
    title: "Commission Settled",
    description: "Agreed commission on Starlight revenue only.",
  },
] as const;

const REPORT_TILES = [
  {
    label: "Bookings through Starlight",
    value: "—",
    subtext: null,
    icon: Calendar,
  },
  {
    label: "Room revenue from these bookings",
    value: "₹ —",
    subtext: null,
    icon: BedDouble,
  },
  {
    label: "Your commission rate",
    value: "—",
    subtext: "As agreed with you",
    icon: Tag,
  },
  {
    label: "Commission payable",
    value: "₹ —",
    subtext: null,
    icon: Receipt,
  },
] as const;

const REASSURANCE_ITEMS = [
  "Guests pay you directly",
  "Walk-ins not included",
  "Monthly report",
] as const;

const TOTAL_LOOP_CARDS = VALUE_CARDS.length + CYCLE_CARDS.length; // 7
const CYCLE_MS = 2500;
const TAP_PAUSE_MS = 6000;

function ValueIcon({ index, active }: { index: number; active: boolean }) {
  const animClass = active
    ? "scale-105 transition-transform duration-500 ease-out"
    : "scale-100 transition-transform duration-500 ease-out";

  switch (index) {
    case 0:
      // Hotel with coin
      return (
        <svg viewBox="0 0 80 68" className={`h-16 w-20 ${animClass}`} fill="none" aria-hidden="true">
          <ellipse cx="38" cy="60" rx="28" ry="4" fill="#D4A84F" fillOpacity="0.22" />
          <rect x="14" y="18" width="38" height="40" rx="4" fill="#FBF6EF" stroke="#101C35" strokeWidth="1.8" />
          <line x1="22" y1="27" x2="32" y2="27" stroke="#D4A84F" strokeWidth="2" />
          <line x1="22" y1="35" x2="32" y2="35" stroke="#D4A84F" strokeWidth="2" />
          <rect x="28" y="44" width="10" height="14" rx="1.5" stroke="#D4A84F" strokeWidth="1.6" />
          {/* 3D Gold Coin */}
          <circle cx="58" cy="40" r="13" fill="#D4A84F" stroke="#101C35" strokeWidth="1.8" />
          <circle cx="58" cy="40" r="8.5" stroke="#FFF2CC" strokeWidth="1.2" />
        </svg>
      );
    case 1:
      // Target with tick
      return (
        <svg viewBox="0 0 80 68" className={`h-16 w-20 ${animClass}`} fill="none" aria-hidden="true">
          <ellipse cx="40" cy="60" rx="24" ry="4" fill="#D4A84F" fillOpacity="0.22" />
          <circle cx="40" cy="34" r="22" fill="#FBF6EF" stroke="#101C35" strokeWidth="1.8" />
          <circle cx="40" cy="34" r="14" stroke="#D4A84F" strokeWidth="1.8" />
          <circle cx="40" cy="34" r="7" fill="#D4A84F" />
          <path d="M 35 34 L 38.5 37.5 L 45.5 30.5" stroke="#101C35" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      // Report with chart
      return (
        <svg viewBox="0 0 80 68" className={`h-16 w-20 ${animClass}`} fill="none" aria-hidden="true">
          <ellipse cx="40" cy="60" rx="24" ry="4" fill="#D4A84F" fillOpacity="0.22" />
          <rect x="18" y="10" width="44" height="48" rx="5" fill="#FBF6EF" stroke="#101C35" strokeWidth="1.8" />
          <rect x="26" y="34" width="6" height="16" rx="1.5" fill="#D4A84F" />
          <rect x="37" y="26" width="6" height="24" rx="1.5" fill="#101C35" />
          <rect x="48" y="18" width="6" height="32" rx="1.5" fill="#D4A84F" />
        </svg>
      );
  }
}

function CycleIllustration({ index, active }: { index: number; active: boolean }) {
  const animClass = active
    ? "scale-105 transition-transform duration-500 ease-out"
    : "scale-100 transition-transform duration-500 ease-out";

  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 100 68" className={`h-16 w-full ${animClass}`} fill="none" aria-hidden="true">
          <rect x="22" y="10" width="56" height="48" rx="6" fill="#142952" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="22" y1="22" x2="78" y2="22" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.4" />
          {[30, 44].map((y, r) =>
            [32, 46, 60].map((x, c) => (
              <rect key={`${r}-${c}`} x={x} y={y} width="8" height="7" rx="1.5" fill="#D4A84F" />
            ))
          )}
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 100 68" className={`h-16 w-full ${animClass}`} fill="none" aria-hidden="true">
          <rect x="18" y="16" width="36" height="38" rx="4" fill="#142952" stroke="#FFFFFF" strokeWidth="1.6" />
          <rect x="31" y="38" width="10" height="16" rx="1" stroke="#D4A84F" strokeWidth="1.5" />
          <circle cx="68" cy="36" r="12" fill="#D4A84F" stroke="#FFF2CC" strokeWidth="1.6" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 100 68" className={`h-16 w-full ${animClass}`} fill="none" aria-hidden="true">
          <rect x="24" y="8" width="52" height="52" rx="6" fill="#142952" stroke="#FFFFFF" strokeWidth="1.6" />
          <line x1="34" y1="20" x2="66" y2="20" stroke="#D4A84F" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="34" y1="32" x2="66" y2="32" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="34" y1="44" x2="58" y2="44" stroke="#D4A84F" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 68" className={`h-16 w-full ${animClass}`} fill="none" aria-hidden="true">
          <rect x="12" y="22" width="22" height="28" rx="3" fill="#142952" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M 38 36 H 62" stroke="#D4A84F" strokeWidth="2.2" strokeDasharray="3 3" />
          <circle cx="50" cy="36" r="6" fill="#D4A84F" stroke="#FFF2CC" strokeWidth="1.4" />
          <polygon points="78,22 89,36 78,50 67,36" fill="#D4A84F" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );
  }
}

function EarningsReportCard({
  prefersReducedMotion,
  isTabVisible,
}: {
  prefersReducedMotion: boolean;
  isTabVisible: boolean;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [activeTile, setActiveTile] = useState<number>(0);
  const [tileHovered, setTileHovered] = useState<number | null>(null);
  const [cycleStarted, setCycleStarted] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCycleStarted(false);
      return;
    }
    if (!inView || cycleStarted) return;

    const t = window.setTimeout(() => setCycleStarted(true), 1700);
    return () => window.clearTimeout(t);
  }, [inView, cycleStarted, prefersReducedMotion]);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      !cycleStarted ||
      !inView ||
      !isTabVisible ||
      tileHovered !== null
    ) {
      return;
    }

    const t = window.setTimeout(() => {
      setActiveTile((prev) => (prev + 1) % REPORT_TILES.length);
    }, 2500);
    return () => window.clearTimeout(t);
  }, [activeTile, cycleStarted, inView, isTabVisible, tileHovered, prefersReducedMotion]);

  const highlightedTile = tileHovered ?? (cycleStarted ? activeTile : -1);

  return (
    <div
      ref={cardRef}
      className="mt-12 overflow-hidden rounded-3xl border border-[#D4A84F]/60 bg-white shadow-[0_24px_56px_rgba(16,28,53,0.1)]"
    >
      {/* 1. HEADER (navy #101C35 band, rounded top) */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#101C35] px-6 py-5 sm:px-8">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A84F]/50 bg-[#172844]">
            <FileBarChart2
              className="h-5 w-5 text-[#D4A84F]"
              aria-hidden="true"
            />
          </div>
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white leading-tight">
              Your Earnings, Made Clear
            </h3>
            <p className="text-sm text-white/80">
              Your monthly Starlight report
            </p>
          </div>
        </div>

        <span className="rounded-full border border-[#D4A84F]/70 bg-[#D4A84F]/15 px-4 py-1.5 text-xs font-semibold text-[#D4A84F]">
          Sample - not real figures
        </span>
      </div>

      <div className="p-6 sm:p-8">
        {/* 2. FOUR REPORT TILES */}
        <div
          onPointerLeave={(e) => {
            if (e.pointerType !== "touch") setTileHovered(null);
          }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_28px_1fr_28px_1fr_28px_1fr] lg:items-stretch lg:gap-0"
        >
          {REPORT_TILES.map((tile, idx) => {
            const Icon = tile.icon;
            const isHighlighted = !prefersReducedMotion && highlightedTile === idx;
            return (
              <div key={tile.label} className="contents">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "touch") setTileHovered(idx);
                  }}
                  className={`relative flex flex-col justify-between rounded-2xl border p-5 transition-all duration-400 ${
                    isHighlighted
                      ? "border-[#D4A84F] bg-[#FFFDF8] ring-2 ring-[#D4A84F]/60 shadow-[0_12px_28px_rgba(212,168,79,0.25)]"
                      : "border-[#D4A84F]/40 bg-white shadow-[0_8px_22px_rgba(16,28,53,0.05)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D4A84F]/50 bg-[#FBF6EF] text-[#8A6220]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-base font-medium leading-snug text-[#101C35]">
                      {tile.label}
                    </p>
                    <p className="mt-2 font-serif text-3xl font-semibold text-[#101C35]">
                      {tile.value}
                    </p>
                    {tile.subtext && (
                      <p className="mt-1 text-sm text-[#8A6220]">
                        {tile.subtext}
                      </p>
                    )}
                  </div>
                </motion.div>

                {idx < REPORT_TILES.length - 1 && (
                  <div
                    className="hidden lg:flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <motion.svg
                      viewBox="0 0 28 20"
                      className="h-5 w-7"
                      fill="none"
                      initial={prefersReducedMotion ? false : { opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35, delay: 0.5 + idx * 0.1 }}
                    >
                      <path
                        d="M 2 10 H 18"
                        stroke="#D4A84F"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <polygon points="16,4 26,10 16,16" fill="#D4A84F" />
                    </motion.svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 3. SPLIT BAR (76px high desktop, fully rounded, never truncated) */}
        <div className="mt-8">
          <div className="flex w-full flex-col gap-2 sm:flex-row sm:gap-0 sm:h-[76px] sm:rounded-full sm:overflow-hidden sm:border sm:border-[#101C35]/15 shadow-sm">
            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0.2, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "left" }}
              className="relative flex min-h-[56px] sm:min-h-0 flex-1 items-center justify-center gap-2.5 rounded-full sm:rounded-none bg-[#D4A84F] px-5 py-3 text-base font-semibold text-[#101C35]"
            >
              {/* Single soft shine across the gold */}
              {!prefersReducedMotion && inView && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: "-100%", opacity: 0 }}
                  animate={{ x: "180%", opacity: [0, 0.55, 0] }}
                  transition={{ duration: 1.0, delay: 1.35, ease: "easeInOut" }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                />
              )}
              <Wallet className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">You keep</span>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { x: 24, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-h-[56px] sm:min-h-0 sm:min-w-[280px] items-center justify-center gap-2.5 rounded-full sm:rounded-none bg-[#101C35] px-6 py-3 text-base font-semibold text-white"
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rotate-45 bg-[#D4A84F]"
              />
              <span className="whitespace-nowrap">Starlight commission</span>
            </motion.div>
          </div>

          <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between text-sm">
            <p className="text-base text-[#101C35]/80">
              Your revenue from Starlight bookings, minus the agreed commission.
            </p>
            <p className="font-medium text-[#8A6220] whitespace-nowrap">
              Illustration, not to scale
            </p>
          </div>
        </div>

        {/* 4. REASSURANCE ROW */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#101C35]/10 pt-5">
          {REASSURANCE_ITEMS.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 text-base font-medium text-[#101C35]"
            >
              <Check className="h-4 w-4 shrink-0 text-[#D4A84F]" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CommercialModel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [tapPausedUntil, setTapPausedUntil] = useState<number>(0);
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setIsTabVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const isHoverOrFocusPaused = hoveredIndex !== null || focusedIndex !== null;
  const isSystemPaused = prefersReducedMotion || !isInView || !isTabVisible;

  useEffect(() => {
    clearTimer();
    if (isSystemPaused || isHoverOrFocusPaused) return;

    const now = Date.now();
    const delay = tapPausedUntil > now ? tapPausedUntil - now : CYCLE_MS;

    timerRef.current = window.setTimeout(() => {
      if (tapPausedUntil > Date.now()) {
        setTapPausedUntil(0);
      } else {
        setActiveIndex((prev) => (prev + 1) % TOTAL_LOOP_CARDS);
      }
    }, delay);

    return () => clearTimer();
  }, [activeIndex, isSystemPaused, isHoverOrFocusPaused, tapPausedUntil]);

  const handleEnter = (index: number, e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    setHoveredIndex(index);
    setActiveIndex(index);
  };

  const handleTap = (index: number, e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") {
      setActiveIndex(index);
      setTapPausedUntil(Date.now() + TAP_PAUSE_MS);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="partnership-terms"
      aria-labelledby="commercial-model-heading"
      className="relative z-20 w-full scroll-mt-[82px] bg-gradient-to-b from-white to-[#FBF6EF] py-20 sm:py-24 text-[#101C35]"
    >
      <div
        onPointerLeave={(e) => {
          if (e.pointerType !== "touch") setHoveredIndex(null);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocusedIndex(null);
          }
        }}
        className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12"
      >
        {/* 1. HEADING */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A84F]/55 bg-[#D4A84F]/15 px-4 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#8A6220]"
            />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8A6220]">
              BUILT FOR HOTEL OWNERS
            </span>
          </div>

          <h2
            id="commercial-model-heading"
            className="mt-4 font-serif text-[clamp(2.25rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#101C35]"
          >
            <span className="block">More Ways to Get Booked.</span>
            <span className="block italic text-[#8A6220]">
              Commission Only When We Bring Them.
            </span>
          </h2>

          <p className="mt-3 text-base sm:text-lg text-[#101C35]/85">
            Guests pay at your hotel. You see everything in one monthly report.
          </p>
        </div>

        {/* 2. THREE VALUE CARDS (indices 0, 1, 2) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VALUE_CARDS.map((card, i) => {
            const globalIdx = i;
            const isActive = !prefersReducedMotion && activeIndex === globalIdx;
            const isLit = prefersReducedMotion || isActive;

            return (
              <article
                key={card.title}
                tabIndex={0}
                onPointerEnter={(e) => handleEnter(globalIdx, e)}
                onPointerDown={(e) => handleTap(globalIdx, e)}
                onClick={() => {
                  setActiveIndex(globalIdx);
                  setTapPausedUntil(Date.now() + TAP_PAUSE_MS);
                }}
                onFocus={() => {
                  setFocusedIndex(globalIdx);
                  setActiveIndex(globalIdx);
                }}
                style={{
                  transform: isActive ? "translateY(-6px)" : "translateY(0px)",
                }}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#101C35]/12 bg-white p-6 shadow-[0_12px_32px_rgba(16,28,53,0.06)] transition-transform duration-500 ease-out outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84F]"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#D4A84F] bg-gradient-to-br from-[#FFFDF8] to-[#F9EBD0] shadow-[0_16px_38px_rgba(212,168,79,0.28)] transition-opacity duration-500 ease-out ${
                    isLit ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div className="relative z-10 flex h-20 items-center justify-start">
                  <ValueIcon index={i} active={isActive} />
                </div>

                <div className="relative z-10 mt-4">
                  <h3 className="font-serif text-2xl font-medium text-[#101C35]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-base leading-relaxed text-[#101C35]/80">
                    {card.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* 3. MONTHLY CYCLE (Navy Panel, 4-card grid with arrows, indices 3..6) */}
        <div className="mt-10 rounded-3xl border border-[#D4A84F]/45 bg-[#0B1529] p-6 sm:p-8 text-white shadow-[0_24px_56px_rgba(16,28,53,0.18)]">
          <div className="flex flex-col items-center gap-4 sm:grid sm:grid-cols-2 sm:gap-5 lg:grid lg:grid-cols-[1fr_40px_1fr_40px_1fr_40px_1fr] lg:items-stretch lg:gap-0">
            {CYCLE_CARDS.map((card, i) => {
              const globalIdx = VALUE_CARDS.length + i;
              const isActive = !prefersReducedMotion && activeIndex === globalIdx;
              const isLit = prefersReducedMotion || isActive;
              const arrowLit =
                prefersReducedMotion || activeIndex >= globalIdx + 1;

              return (
                <div key={card.number} className="contents">
                  <article
                    tabIndex={0}
                    onPointerEnter={(e) => handleEnter(globalIdx, e)}
                    onPointerDown={(e) => handleTap(globalIdx, e)}
                    onClick={() => {
                      setActiveIndex(globalIdx);
                      setTapPausedUntil(Date.now() + TAP_PAUSE_MS);
                    }}
                    onFocus={() => {
                      setFocusedIndex(globalIdx);
                      setActiveIndex(globalIdx);
                    }}
                    style={{
                      transform: isActive ? "translateY(-6px)" : "translateY(0px)",
                    }}
                    className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#102040]/90 p-5 transition-transform duration-500 ease-out outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84F]"
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#D4A84F] bg-[#142952] shadow-[0_0_24px_rgba(212,168,79,0.35)] transition-opacity duration-500 ease-out ${
                        isLit ? "opacity-100" : "opacity-0"
                      }`}
                    />

                    <div className="relative z-10">
                      <span className="text-sm font-semibold tracking-[0.18em] text-[#D4A84F]">
                        {card.number}
                      </span>
                      <div className="my-3">
                        <CycleIllustration index={i} active={isActive} />
                      </div>
                    </div>

                    <div className="relative z-10">
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-white">
                        {card.title}
                      </h3>
                      <p className="mt-1 text-base leading-snug text-white/85">
                        {card.description}
                      </p>
                    </div>
                  </article>

                  {i < CYCLE_CARDS.length - 1 && (
                    <>
                      <div
                        className="hidden lg:flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 40 24" className="h-6 w-10" fill="none">
                          <path
                            d="M 2 12 H 24"
                            stroke={arrowLit ? "#D4A84F" : "rgba(255,255,255,0.28)"}
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            style={{ transition: "stroke 400ms ease" }}
                          />
                          <polygon
                            points="22,4 38,12 22,20"
                            fill={arrowLit ? "#D4A84F" : "rgba(255,255,255,0.28)"}
                            style={{ transition: "fill 400ms ease" }}
                          />
                        </svg>
                      </div>

                      <div
                        className="flex justify-center sm:hidden"
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 24 28" className="h-7 w-6" fill="none">
                          <path
                            d="M 12 2 V 16"
                            stroke={arrowLit ? "#D4A84F" : "rgba(255,255,255,0.28)"}
                            strokeWidth="3.5"
                            strokeLinecap="round"
                          />
                          <polygon
                            points="5,15 12,26 19,15"
                            fill={arrowLit ? "#D4A84F" : "rgba(255,255,255,0.28)"}
                          />
                        </svg>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. YOUR EARNINGS, MADE CLEAR */}
        <EarningsReportCard
          prefersReducedMotion={prefersReducedMotion}
          isTabVisible={isTabVisible}
        />

        {/* 5. NOTE AND BUTTON */}
        <div className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="w-full rounded-2xl border border-[#D4A84F]/60 bg-white px-6 py-5 text-base leading-relaxed text-[#101C35] shadow-sm">
            Your commission rate depends on your property and the revenue
            generated. It is agreed with you in your partnership agreement.
          </p>

          <a
            href="#enquiry"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1529] px-8 py-4 text-base font-semibold text-white shadow-[0_0_28px_rgba(212,168,79,0.4)] ring-2 ring-[#D4A84F]/70 transition-colors duration-200 hover:bg-[#142952] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A84F]"
          >
            <span>Discuss Your Commission</span>
            <ArrowRight className="h-4 w-4 text-[#D4A84F]" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
