"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import {
  ClipboardList,
  Clock,
  Cpu,
  Globe,
  Headphones,
  Layers,
} from "lucide-react";

const BENEFITS = [
  {
    id: "wider-reach",
    title: "Wider Reach",
    description: "Show your hotel on our website and app.",
    icon: Globe,
    x: 0,
    y: 10, // centre y = 75
    path: "M520 75 H600 L694 164",
    endA: [520, 75] as const,
    endB: [694, 164] as const,
  },
  {
    id: "everything-one-place",
    title: "Everything in One Place",
    description: "Rooms, rates and bookings together.",
    icon: Layers,
    x: 0,
    y: 205, // centre y = 270
    path: "M520 270 H650",
    endA: [520, 270] as const,
    endB: [650, 270] as const,
  },
  {
    id: "smart-technology",
    title: "Smart Technology",
    description: "Booking and hotel tools that work together.",
    icon: Cpu,
    x: 0,
    y: 400, // centre y = 465
    path: "M520 465 H600 L694 376",
    endA: [520, 465] as const,
    endB: [694, 376] as const,
  },
  {
    id: "nightly-hourly",
    title: "Nightly and Hourly Stays",
    description: "More ways to sell a room, where applicable.",
    icon: Clock,
    x: 1080,
    y: 10, // centre y = 75
    path: "M1080 75 H1000 L906 164",
    endA: [1080, 75] as const,
    endB: [906, 164] as const,
  },
  {
    id: "clear-records",
    title: "Clear Booking Records",
    description: "Find every booking and report easily.",
    icon: ClipboardList,
    x: 1080,
    y: 205, // centre y = 270
    path: "M1080 270 H950",
    endA: [1080, 270] as const,
    endB: [950, 270] as const,
  },
  {
    id: "partner-support",
    title: "Partner Support",
    description: "Our team helps from onboarding onwards.",
    icon: Headphones,
    x: 1080,
    y: 400, // centre y = 465
    path: "M1080 465 H1000 L906 376",
    endA: [1080, 465] as const,
    endB: [906, 376] as const,
  },
] as const;

const CYCLE_MS = 2500;
const TAP_PAUSE_MS = 6000;

/** Convert 1600px stage coordinates to cqw */
const cqw = (px: number) => `${(px / 16).toFixed(4)}cqw`;

export function BenefitsSection() {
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
        setActiveIndex((prev) => (prev + 1) % BENEFITS.length);
      }
    }, delay);

    return () => clearTimer();
  }, [activeIndex, isSystemPaused, isHoverOrFocusPaused, tapPausedUntil]);

  const activeBenefit = BENEFITS[activeIndex];
  const ActiveIcon = activeBenefit.icon;

  return (
    <section
      ref={sectionRef}
      id="why-starlight"
      aria-labelledby="why-starlight-heading"
      className="relative z-20 w-full scroll-mt-[82px] overflow-hidden bg-gradient-to-b from-[#FBF6EF] to-white pt-[clamp(96px,10vh,116px)] pb-12 sm:pb-16 text-[#101C35]"
    >
      {/* Top Curved Edge joining Section 6 (#0B1529) to Section 7 (#FBF6EF) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 sm:h-12 w-full overflow-hidden"
      >
        <svg
          viewBox="0 0 1600 48"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <path d="M0 0 L1600 0 L1600 8 Q 800 48 0 8 Z" fill="#0B1529" />
          <path d="M0 8 Q 800 48 1600 8" stroke="#D4A84F" strokeWidth="1.75" />
        </svg>
      </div>

      {/* Soft gold light behind centre */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[58%] h-[360px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(212,168,79,0.16)_0%,_rgba(255,255,255,0)_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A84F]/55 bg-[#D4A84F]/15 px-4 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#8A6220]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A6220]">
              WHY STARLIGHT
            </span>
          </div>

          <h2
            id="why-starlight-heading"
            className="mt-2.5 font-serif text-[clamp(2rem,4.2vh,3.25rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#101C35]"
          >
            <span className="block">More Than a Listing.</span>
            <span className="block italic text-[#8A6220]">
              A Partner for Growth.
            </span>
          </h2>
        </div>

        {/* ================================================================= */}
        {/* DESKTOP STAGE (>= 1100px): 1600x540 shared coordinate system      */}
        {/* ================================================================= */}
        <div
          onPointerLeave={(e) => {
            if (e.pointerType !== "touch") setHoveredIndex(null);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocusedIndex(null);
            }
          }}
          className="hidden min-[1100px]:block relative mx-auto mt-6 aspect-[1600/540] w-full"
          style={{
            maxWidth: "min(1600px, calc((100svh - 250px) * 1600 / 540))",
            containerType: "inline-size",
          }}
        >
          {/* SVG Lines (2px, rounded joins, 6px end dots, userSpaceOnUse filter) */}
          <svg
            viewBox="0 0 1600 540"
            className="pointer-events-none absolute inset-0 h-full w-full z-0"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <filter
                id="benefitsLineGlow"
                filterUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="1600"
                height="540"
              >
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {BENEFITS.map((item, index) => {
              const isActive = !prefersReducedMotion && activeIndex === index;
              return (
                <g key={item.id}>
                  <path
                    d={item.path}
                    stroke={isActive ? "#D4A84F" : "rgba(212, 168, 79, 0.35)"}
                    strokeWidth="2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    filter={isActive ? "url(#benefitsLineGlow)" : undefined}
                    style={{ transition: "stroke 400ms ease" }}
                  />
                  {/* 6px (r=3) gold dot at both ends */}
                  <circle
                    cx={item.endA[0]}
                    cy={item.endA[1]}
                    r="3"
                    fill={isActive ? "#D4A84F" : "rgba(212, 168, 79, 0.5)"}
                  />
                  <circle
                    cx={item.endB[0]}
                    cy={item.endB[1]}
                    r="3"
                    fill={isActive ? "#D4A84F" : "rgba(212, 168, 79, 0.5)"}
                  />

                  {/* Light dot travelling from centre to card when active */}
                  {isActive && isInView && isTabVisible && (
                    <circle
                      r="4.5"
                      fill="#FFF5D6"
                      stroke="#D4A84F"
                      strokeWidth="1.5"
                    >
                      <animateMotion
                        key={`travel-${activeIndex}`}
                        dur="1.4s"
                        repeatCount="indefinite"
                        keyPoints="1;0"
                        keyTimes="0;1"
                        calcMode="linear"
                        path={item.path}
                      />
                    </circle>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Centre Circle at (800, 270), radius 150 (300x300) */}
          <div
            className="absolute z-10 flex flex-col items-center justify-center rounded-full border border-[#D4A84F]/60 bg-white text-center shadow-[0_18px_48px_rgba(16,28,53,0.1)]"
            style={{
              left: `${(650 / 1600) * 100}%`,
              top: `${(120 / 540) * 100}%`,
              width: `${(300 / 1600) * 100}%`,
              height: `${(300 / 540) * 100}%`,
            }}
          >
            {/* Inner Gold Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full border border-[#D4A84F]/40"
              style={{ inset: cqw(10) }}
            />

            {/* Equal-width/height Starlight Gold Diamond */}
            <div
              aria-hidden="true"
              className="rotate-45 bg-[#D4A84F] shadow-[0_0_16px_rgba(212,168,79,0.5)]"
              style={{ width: cqw(28), height: cqw(28) }}
            />

            {/* Active Reason Icon & Short Title */}
            <div
              className="mt-3 flex flex-col items-center px-3"
              style={{ marginTop: cqw(16) }}
            >
              <ActiveIcon
                className="text-[#8A6220]"
                style={{ width: cqw(30), height: cqw(30) }}
                aria-hidden="true"
              />
              <span
                className="mt-1 font-serif font-semibold leading-tight text-[#101C35]"
                style={{ fontSize: cqw(22), marginTop: cqw(6) }}
              >
                {activeBenefit.title}
              </span>
            </div>
          </div>

          {/* Six Cards (all exactly 520 x 130) */}
          {BENEFITS.map((card, index) => {
            const Icon = card.icon;
            const isActive = !prefersReducedMotion && activeIndex === index;

            return (
              <article
                key={card.id}
                tabIndex={0}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch") {
                    setHoveredIndex(index);
                    setActiveIndex(index);
                  }
                }}
                onPointerDown={(e) => {
                  if (e.pointerType === "touch") {
                    setActiveIndex(index);
                    setTapPausedUntil(Date.now() + TAP_PAUSE_MS);
                  }
                }}
                onClick={() => {
                  setActiveIndex(index);
                  setTapPausedUntil(Date.now() + TAP_PAUSE_MS);
                }}
                onFocus={() => {
                  setFocusedIndex(index);
                  setActiveIndex(index);
                }}
                style={{
                  left: `${(card.x / 1600) * 100}%`,
                  top: `${(card.y / 540) * 100}%`,
                  width: `${(520 / 1600) * 100}%`,
                  height: `${(130 / 540) * 100}%`,
                  padding: `0 ${cqw(24)}`,
                  gap: cqw(18),
                }}
                className="absolute z-10 flex items-center overflow-hidden rounded-[18px] border border-[#D4A84F]/30 bg-white shadow-[0_10px_28px_rgba(16,28,53,0.06)] outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84F]"
              >
                {/* Active Ivory-to-Gold Overlay (no scaling/lifting) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-[18px] border-2 border-[#D4A84F] bg-gradient-to-br from-[#FFFDF8] to-[#F9EBD0] shadow-[0_12px_32px_rgba(212,168,79,0.28)] transition-opacity duration-500 ease-out ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Icon Tile Left */}
                <div
                  className={`relative z-10 flex shrink-0 items-center justify-center rounded-xl border transition-colors duration-500 ${
                    isActive
                      ? "border-[#D4A84F] bg-[#D4A84F] text-white"
                      : "border-[#D4A84F]/35 bg-[#FBF6EF] text-[#8A6220]"
                  }`}
                  style={{ width: cqw(56), height: cqw(56) }}
                >
                  <Icon
                    style={{ width: cqw(26), height: cqw(26) }}
                    aria-hidden="true"
                  />
                </div>

                {/* Vertically Centred Title & Line */}
                <div className="relative z-10 min-w-0">
                  <h3
                    className="font-serif font-semibold leading-tight text-[#101C35]"
                    style={{ fontSize: cqw(26) }}
                  >
                    {card.title}
                  </h3>
                  <p
                    className="mt-0.5 leading-snug text-[#101C35]/75"
                    style={{ fontSize: cqw(17) }}
                  >
                    {card.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* ================================================================= */}
        {/* BELOW 1100px: Small centre diamond + equal-width stacked cards    */}
        {/* ================================================================= */}
        <div
          onPointerLeave={(e) => {
            if (e.pointerType !== "touch") setHoveredIndex(null);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocusedIndex(null);
            }
          }}
          className="mt-7 flex flex-col items-center min-[1100px]:hidden"
        >
          {/* Small Centre Diamond */}
          <div className="mb-6 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#D4A84F]/60 bg-white shadow-[0_12px_28px_rgba(16,28,53,0.08)]">
            <div
              aria-hidden="true"
              className="h-5 w-5 rotate-45 bg-[#D4A84F] shadow-[0_0_12px_rgba(212,168,79,0.5)]"
            />
          </div>

          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            {BENEFITS.map((card, index) => {
              const Icon = card.icon;
              const isActive = !prefersReducedMotion && activeIndex === index;
              return (
                <article
                  key={card.id}
                  tabIndex={0}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "touch") {
                      setHoveredIndex(index);
                      setActiveIndex(index);
                    }
                  }}
                  onPointerDown={(e) => {
                    if (e.pointerType === "touch") {
                      setActiveIndex(index);
                      setTapPausedUntil(Date.now() + TAP_PAUSE_MS);
                    }
                  }}
                  onClick={() => {
                    setActiveIndex(index);
                    setTapPausedUntil(Date.now() + TAP_PAUSE_MS);
                  }}
                  onFocus={() => {
                    setFocusedIndex(index);
                    setActiveIndex(index);
                  }}
                  className="relative flex items-center gap-4 overflow-hidden rounded-[18px] border border-[#D4A84F]/30 bg-white p-4 shadow-[0_10px_28px_rgba(16,28,53,0.06)] outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84F]"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-[18px] border-2 border-[#D4A84F] bg-gradient-to-br from-[#FFFDF8] to-[#F9EBD0] shadow-[0_12px_32px_rgba(212,168,79,0.28)] transition-opacity duration-500 ease-out ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-500 ${
                      isActive
                        ? "border-[#D4A84F] bg-[#D4A84F] text-white"
                        : "border-[#D4A84F]/35 bg-[#FBF6EF] text-[#8A6220]"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <div className="relative z-10 min-w-0">
                    <h3 className="font-serif text-xl font-semibold leading-tight text-[#101C35]">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-snug text-[#101C35]/75">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
