"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  BedDouble,
  Briefcase,
  Building2,
  Calendar,
  CalendarCheck,
  ChartColumn,
  Globe,
  Laptop,
  Layers,
  Plus,
  Users,
} from "lucide-react";
import { SHOW_CHANNEL_LOGOS } from "@/lib/constants";

interface CapabilityCard {
  number: string;
  title: string;
  description: string;
  icon: typeof Laptop;
}

const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    number: "01",
    title: "Online Distribution",
    description: "List your hotel on Starlight and reach a wider audience.",
    icon: Laptop,
  },
  {
    number: "02",
    title: "Inventory Management",
    description: "Manage rooms, availability and pricing in one place.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Channels and Reservations",
    description: "Coordinate bookings across multiple channels.",
    icon: CalendarCheck,
  },
  {
    number: "04",
    title: "Booking and Revenue",
    description:
      "Track reservations, performance and revenue with clear insights.",
    icon: ChartColumn,
  },
];

const CYCLE_MS = 2800;
const TAP_PAUSE_MS = 6000;

export function SolutionsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [tapPausedUntil, setTapPausedUntil] = useState<number>(0);
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const timerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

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
  const isSystemPaused =
    Boolean(prefersReducedMotion) || !isInView || !isTabVisible;
  const isPaused =
    isSystemPaused || isHoverOrFocusPaused || tapPausedUntil > Date.now();

  useEffect(() => {
    clearTimer();

    if (isSystemPaused || isHoverOrFocusPaused) {
      return;
    }

    const now = Date.now();
    const delay = tapPausedUntil > now ? tapPausedUntil - now : CYCLE_MS;

    timerRef.current = window.setTimeout(() => {
      if (tapPausedUntil > Date.now()) {
        setTapPausedUntil(0);
      } else {
        setActiveIndex((prev) => (prev + 1) % CAPABILITY_CARDS.length);
      }
    }, delay);

    return () => clearTimer();
  }, [activeIndex, isSystemPaused, isHoverOrFocusPaused, tapPausedUntil]);

  const handleCardPointerEnter = (
    index: number,
    e: React.PointerEvent<HTMLElement>
  ) => {
    if (e.pointerType === "touch") return;
    setHoveredIndex(index);
    setActiveIndex(index);
  };

  const handleRowPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    setHoveredIndex(null);
  };

  const handleCardPointerDown = (
    index: number,
    e: React.PointerEvent<HTMLElement>
  ) => {
    if (e.pointerType === "touch") {
      setActiveIndex(index);
      setTapPausedUntil(Date.now() + TAP_PAUSE_MS);
    }
  };

  const handleCardFocus = (index: number) => {
    setFocusedIndex(index);
    setActiveIndex(index);
  };

  const handleRowBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setFocusedIndex(null);
    }
  };

  const animateEntrance = !prefersReducedMotion;
  const showFlowDots = animateEntrance && isInView && isTabVisible;

  return (
    <section
      ref={sectionRef}
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative z-20 w-full scroll-mt-[80px] overflow-hidden bg-[#04122B] text-white"
    >
      {/* Clear blue radial glow behind the diagram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[46%] h-[560px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(30,86,184,0.48)_0%,_rgba(12,40,94,0.28)_45%,_rgba(4,18,43,0)_76%)] blur-2xl"
      />

      {/* Upper-left fine wave lines (kept clear of badge) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-0 top-10 z-0 h-20 w-[30vw]"
      >
        <svg
          viewBox="0 0 600 96"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <path
            d="M 0 26 C 180 6, 360 64, 600 22"
            stroke="#FFC861"
            strokeOpacity="0.28"
            strokeWidth="1.4"
          />
          <path
            d="M 0 48 C 200 26, 390 80, 600 44"
            stroke="#FFE2A0"
            strokeOpacity="0.18"
            strokeWidth="1.1"
          />
        </svg>
      </div>

      {/* ================================================================= */}
      {/* DESKTOP (>= 1024px): 1600px centred content, >=104px side margins */}
      {/* ================================================================= */}
      <div className="hidden lg:block relative z-10 mx-auto w-full max-w-[1808px] px-[104px] pt-[clamp(48px,4vw,72px)] pb-[clamp(56px,4.5vw,80px)]">
        {/* Heading */}
        <div className="mx-auto max-w-[1600px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFC861] bg-[#0B1F44]/90 px-5 py-1.5 shadow-[0_0_20px_rgba(255,200,97,0.35)]">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rotate-45 bg-[#FFC861]"
            />
            <span className="text-[clamp(12px,0.75vw,14px)] font-semibold uppercase tracking-[0.18em] text-[#FFE2A0]">
              THE SOLUTION
            </span>
          </div>

          <h2
            id="solutions-heading"
            className="mt-[clamp(14px,1.1vw,20px)] font-serif text-[clamp(2.25rem,3.15vw,60px)] font-semibold leading-[1.1] tracking-[-0.02em] text-white"
          >
            <span>One Partner. </span>
            <span className="italic text-[#FFC861]">
              One Connected Ecosystem.
            </span>
          </h2>

          <p className="mt-[clamp(12px,0.9vw,16px)] font-sans text-[clamp(16px,1.05vw,20px)] font-normal text-white/95">
            Your hotel, bookings, channels and travellers, brought together on
            Starlight.
          </p>
        </div>

        {/* Ecosystem Diagram (2-row normal-flow CSS Grid: pills 24px below artwork, cards 48px below) */}
        <div className="mx-auto mt-[clamp(56px,4vw,64px)] grid w-full max-w-[1600px] grid-cols-[24fr_6fr_27fr_43fr] items-end">
          {/* Row 1, Col 1: Hotel Art */}
          <motion.div
            className="flex w-full items-end justify-center"
            initial={animateEntrance ? { opacity: 0, y: 18 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/starlight-hotel.webp"
              alt="Your Hotel on a glowing gold platform"
              width={1536}
              height={1024}
              sizes="24vw"
              className="h-auto w-full object-contain brightness-110 saturate-110"
            />
          </motion.div>

          {/* Row 1, Col 2: Arrow 1 */}
          <div className="flex self-center items-center">
            <svg
              viewBox="0 0 120 40"
              className="h-10 w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <filter
                  id="solArrowGlow"
                  filterUnits="userSpaceOnUse"
                  x="-20"
                  y="-20"
                  width="160"
                  height="80"
                >
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <motion.path
                d="M 4 20 L 96 20"
                stroke="#FFC861"
                strokeWidth="4"
                strokeLinecap="round"
                filter="url(#solArrowGlow)"
                initial={animateEntrance ? { pathLength: 0, opacity: 0 } : false}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.polygon
                points="94,10 116,20 94,30"
                fill="#FFE2A0"
                filter="url(#solArrowGlow)"
                initial={animateEntrance ? { opacity: 0 } : false}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: 0.65 }}
              />
              {showFlowDots && (
                <circle r="3.5" fill="#FFE2A0">
                  <animateMotion
                    dur="2.8s"
                    repeatCount="indefinite"
                    path="M 4 20 L 94 20"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;1;1;0"
                    keyTimes="0;0.12;0.82;1"
                    dur="2.8s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
            </svg>
          </div>

          {/* Row 1, Col 3: Laptop + Gold Ring in ONE wrapper */}
          <motion.div
            className="relative w-full pb-[4%]"
            initial={animateEntrance ? { opacity: 0, y: 18 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[15%] rounded-[100%] border-[3px] border-[#FFC861] bg-[radial-gradient(ellipse_at_center,_rgba(255,200,97,0.34)_0%,_rgba(4,18,43,0.85)_70%,_transparent_100%)] shadow-[0_0_24px_rgba(255,200,97,0.65)]"
            />
            <div className="relative z-10 mx-auto w-[92%]">
              <Image
                src="/starlight-website-mobile-mockup.webp"
                alt="Starlight website and mobile app platform"
                width={1752}
                height={897}
                sizes="28vw"
                className="h-auto w-full object-contain brightness-110 saturate-110"
              />
            </div>
          </motion.div>

          {/* Col 4+5 (row-span-2 self-center): Split Arrows + Compact Boxes */}
          <div className="row-span-2 self-center grid grid-cols-[8fr_35fr] items-stretch">
            {/* Split Arrows spanning exact height of boxes */}
            <div className="relative self-stretch">
              <svg
                viewBox="0 0 160 400"
                preserveAspectRatio="none"
                className="pointer-events-none h-full w-full overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <filter
                    id="solSplitGlow2"
                    filterUnits="userSpaceOnUse"
                    x="-20"
                    y="-20"
                    width="200"
                    height="440"
                  >
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <motion.path
                  d="M 0 200 C 66 200, 80 94, 138 94"
                  stroke="#FFC861"
                  strokeWidth="4"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#solSplitGlow2)"
                  initial={
                    animateEntrance ? { pathLength: 0, opacity: 0 } : false
                  }
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
                <motion.path
                  d="M 0 200 C 66 200, 80 306, 138 306"
                  stroke="#FFC861"
                  strokeWidth="4"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  filter="url(#solSplitGlow2)"
                  initial={
                    animateEntrance ? { pathLength: 0, opacity: 0 } : false
                  }
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
                {showFlowDots && (
                  <>
                    <circle r="3.5" fill="#FFE2A0">
                      <animateMotion
                        dur="3.2s"
                        begin="0.5s"
                        repeatCount="indefinite"
                        path="M 0 200 C 66 200, 80 94, 134 94"
                      />
                      <animate
                        attributeName="opacity"
                        values="0;1;1;0"
                        keyTimes="0;0.12;0.82;1"
                        dur="3.2s"
                        begin="0.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle r="3.5" fill="#FFE2A0">
                      <animateMotion
                        dur="3.2s"
                        begin="1.1s"
                        repeatCount="indefinite"
                        path="M 0 200 C 66 200, 80 306, 134 306"
                      />
                      <animate
                        attributeName="opacity"
                        values="0;1;1;0"
                        keyTimes="0;0.12;0.82;1"
                        dur="3.2s"
                        begin="1.1s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </>
                )}
              </svg>

              <motion.svg
                viewBox="0 0 22 20"
                className="pointer-events-none absolute right-0 top-[23.5%] h-5 w-[22px] -translate-y-1/2"
                fill="none"
                aria-hidden="true"
                initial={animateEntrance ? { opacity: 0 } : false}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: 0.9 }}
              >
                <polygon points="0,0 22,10 0,20" fill="#FFE2A0" />
              </motion.svg>
              <motion.svg
                viewBox="0 0 22 20"
                className="pointer-events-none absolute right-0 top-[76.5%] h-5 w-[22px] -translate-y-1/2"
                fill="none"
                aria-hidden="true"
                initial={animateEntrance ? { opacity: 0 } : false}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: 0.95 }}
              >
                <polygon points="0,0 22,10 0,20" fill="#FFE2A0" />
              </motion.svg>
            </div>

            {/* Compact Boxes (~150px each, p-5, gap-5, natural height) */}
            <div className="flex flex-col gap-5">
              {/* Booking Channels */}
              <motion.div
                className="flex flex-col rounded-2xl border-2 border-[#FFC861] bg-[#0B1F44]/85 p-5 shadow-[0_0_20px_rgba(255,200,97,0.35)] backdrop-blur-md"
                initial={animateEntrance ? { opacity: 0, y: 18 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FFC861]/60 bg-[#04122B]">
                    <Calendar
                      className="h-5 w-5 text-[#FFC861]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="text-[clamp(17px,1.15vw,22px)] font-semibold leading-tight text-white">
                      Booking Channels
                    </h3>
                    <p className="text-[clamp(13px,0.85vw,16px)] text-white/95">
                      OTAs, Travel Portals &amp; Partner Networks
                    </p>
                  </div>
                </div>

                {SHOW_CHANNEL_LOGOS ? (
                  <div className="mt-3.5 flex w-full items-center justify-center">
                    <Image
                      src="/starlight-booking-channel-logos-transparent.webp"
                      alt="Booking.com, Airbnb, Agoda and more"
                      width={2488}
                      height={672}
                      sizes="28vw"
                      className="h-[46px] w-auto max-w-full object-contain object-center"
                    />
                  </div>
                ) : (
                  <div className="mt-3.5 grid grid-cols-4 gap-2.5">
                    {[
                      { icon: Globe, label: "Web Portal" },
                      { icon: BedDouble, label: "Stay Network" },
                      { icon: Briefcase, label: "Travel Desk" },
                    ].map(({ icon: TileIcon, label }) => (
                      <div
                        key={label}
                        className="flex h-11 items-center justify-center rounded-lg border border-white/25 bg-[#04122B]/80"
                      >
                        <TileIcon
                          className="h-5 w-5 text-[#FFC861]"
                          aria-hidden="true"
                        />
                        <span className="sr-only">{label}</span>
                      </div>
                    ))}
                    <div className="flex h-11 items-center justify-center rounded-lg border border-dashed border-[#FFC861]/70 bg-[#04122B]/50">
                      <Plus
                        className="h-5 w-5 text-[#FFC861]"
                        aria-hidden="true"
                      />
                      <span className="sr-only">More channels</span>
                    </div>
                  </div>
                )}
              </motion.div>

              {/* Travellers */}
              <motion.div
                className="flex items-center justify-between gap-4 rounded-2xl border-2 border-[#FFC861] bg-[#0B1F44]/85 p-5 shadow-[0_0_20px_rgba(255,200,97,0.35)] backdrop-blur-md"
                initial={animateEntrance ? { opacity: 0, y: 18 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="flex min-w-0 items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FFC861]/60 bg-[#04122B]">
                    <Users
                      className="h-5 w-5 text-[#FFC861]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[clamp(17px,1.15vw,22px)] font-semibold leading-tight text-white">
                      Travellers
                    </h3>
                    <p className="text-[clamp(13px,0.85vw,16px)] text-white/95">
                      Reach more guests across web and mobile
                    </p>
                  </div>
                </div>

                <div className="w-[190px] xl:w-[205px] shrink-0 flex items-center justify-end">
                  <Image
                    src="/starlight-website-mobile-mockup.webp"
                    alt="Starlight website and mobile app"
                    width={1752}
                    height={897}
                    sizes="14vw"
                    className="h-auto w-full object-contain brightness-110 saturate-110"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Row 2, Col 1: Hotel Pill + Caption (24px below visible platform, shared baseline) */}
          <div className="mt-4 flex flex-col items-center">
            <div className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#FFC861] bg-[#0B1F44]/90 px-6 py-2 shadow-[0_0_20px_rgba(255,200,97,0.35)]">
              <Building2
                className="h-5 w-5 text-[#FFC861]"
                aria-hidden="true"
              />
              <span className="text-[clamp(15px,0.95vw,18px)] font-medium text-white whitespace-nowrap">
                Your Hotel
              </span>
            </div>
            <p className="mt-3 text-center text-[clamp(13px,0.85vw,16px)] text-white/95">
              Rooms, Rates &amp; Availability
            </p>
          </div>

          {/* Row 2, Col 2: spacer */}
          <div />

          {/* Row 2, Col 3: Platform Pill + Caption (24px below visible ring, shared baseline) */}
          <div className="mt-4 flex flex-col items-center">
            <div className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#FFC861] bg-[#0B1F44]/90 px-6 py-2 shadow-[0_0_20px_rgba(255,200,97,0.35)]">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rotate-45 bg-[#FFC861]"
              />
              <span className="text-[clamp(15px,0.95vw,18px)] font-semibold text-white whitespace-nowrap">
                Starlight Platform
              </span>
            </div>
            <p className="mt-3 text-center text-[clamp(13px,0.85vw,16px)] text-white/95">
              Distribute • Manage • Accept Bookings
            </p>
          </div>
        </div>

        {/* Bottom Cards (max 1600px, 48px below diagram, 28px gap, 28px padding, equal height) */}
        <div
          onPointerLeave={handleRowPointerLeave}
          onBlur={handleRowBlur}
          className="mx-auto mt-12 grid max-w-[1600px] grid-cols-4 items-stretch gap-7"
        >
          {CAPABILITY_CARDS.map((card, index) => {
            const Icon = card.icon;
            const isActive = activeIndex === index;
            const isHovered = hoveredIndex === index;
            return (
              <article
                key={card.number}
                tabIndex={0}
                onPointerEnter={(e) => handleCardPointerEnter(index, e)}
                onPointerDown={(e) => handleCardPointerDown(index, e)}
                onClick={() => {
                  setActiveIndex(index);
                  setTapPausedUntil(Date.now() + TAP_PAUSE_MS);
                }}
                onFocus={() => handleCardFocus(index)}
                style={{
                  transform: isHovered ? "translateY(-6px)" : "translateY(0px)",
                }}
                className="relative z-20 flex h-full flex-col justify-start gap-5 overflow-hidden rounded-2xl border-[1.5px] border-white/35 bg-[#0B1F44]/75 p-7 backdrop-blur-md transition-transform duration-500 ease-out outline-none focus-visible:ring-2 focus-visible:ring-[#FFC861]"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-2xl border-[3px] border-[#FFC861] bg-[#0F2A5A]/95 shadow-[0_0_32px_rgba(255,200,97,0.45)] transition-opacity duration-500 ease-out ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div className="relative z-10 flex items-center gap-3.5">
                  <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-xl border border-[#FFC861]/60 bg-[#04122B]">
                    <Icon
                      className="h-6 w-6 text-[#FFC861]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3
                    className={`font-sans text-[clamp(16px,1vw,19px)] font-bold leading-snug xl:whitespace-nowrap transition-colors duration-500 ease-out ${
                      isActive ? "text-[#FFC861]" : "text-white"
                    }`}
                  >
                    {card.title}
                  </h3>
                </div>

                <p className="relative z-10 font-sans text-[clamp(14px,0.85vw,16px)] leading-[1.65] text-white/80">
                  {card.description}
                </p>

                {isActive && !prefersReducedMotion && (
                  <div
                    key={`progress-${activeIndex}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left bg-[#FFC861]"
                    style={{
                      animation: `cardProgressFill ${CYCLE_MS}ms linear 1 forwards`,
                      animationPlayState: isPaused ? "paused" : "running",
                    }}
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* MOBILE / TABLET (< 1024px): Responsive stacked layout             */}
      {/* ================================================================= */}
      <div className="lg:hidden relative z-10 mx-auto w-full max-w-3xl px-5 pt-[clamp(56px,8vw,84px)] pb-[clamp(64px,9vw,100px)] sm:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#FFC861] bg-[#0B1F44]/90 px-4 py-1 shadow-[0_0_18px_rgba(255,200,97,0.3)]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#FFC861]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFE2A0]">
              THE SOLUTION
            </span>
          </div>

          <h2 className="mt-[clamp(16px,2.5vw,24px)] font-serif text-3xl sm:text-4xl font-medium leading-tight text-white">
            <span>One Partner. </span>
            <span className="italic text-[#FFC861]">
              One Connected Ecosystem.
            </span>
          </h2>

          <p className="mt-[clamp(12px,2vw,20px)] text-sm sm:text-base text-white/90">
            Your hotel, bookings, channels and travellers, brought together on
            Starlight.
          </p>
        </div>

        {/* Stacked Ecosystem */}
        <div className="mt-[clamp(32px,5vw,56px)] flex flex-col items-center gap-5">
          <div className="flex flex-col items-center text-center">
            <Image
              src="/starlight-hotel.webp"
              alt="Your Hotel on a glowing gold platform"
              width={1536}
              height={1024}
              sizes="240px"
              className="h-auto w-[230px] object-contain brightness-110 saturate-110"
            />
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-[#FFC861] bg-[#0B1F44]/90 px-4 py-1.5 text-xs font-medium text-white shadow-[0_0_18px_rgba(255,200,97,0.3)]">
              <Building2
                className="h-3.5 w-3.5 text-[#FFC861]"
                aria-hidden="true"
              />
              <span>Your Hotel</span>
            </div>
            <p className="mt-2 text-xs text-white/90">
              Rooms, Rates &amp; Availability
            </p>
          </div>

          <svg
            viewBox="0 0 24 34"
            className="h-9 w-6"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 2 V22"
              stroke="#FFC861"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <polygon points="5,20 12,32 19,20" fill="#FFE2A0" />
          </svg>

          <div className="flex flex-col items-center text-center">
            <div className="relative flex flex-col items-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 h-6 w-[230px] rounded-[100%] border-[3px] border-[#FFC861] bg-[radial-gradient(ellipse_at_center,_rgba(255,200,97,0.3)_0%,_rgba(4,18,43,0.85)_70%,_transparent_100%)] shadow-[0_0_24px_rgba(255,200,97,0.65)]"
              />
              <Image
                src="/starlight-website-mobile-mockup.webp"
                alt="Starlight website and mobile app platform"
                width={1752}
                height={897}
                sizes="260px"
                className="relative z-10 h-auto w-[250px] object-contain brightness-110 saturate-110"
              />
            </div>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-[#FFC861] bg-[#0B1F44]/90 px-4 py-1.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(255,200,97,0.3)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rotate-45 bg-[#FFC861]"
              />
              <span>Starlight Platform</span>
            </div>
            <p className="mt-2 text-xs text-white/90">
              Distribute • Manage • Accept Bookings
            </p>
          </div>

          <svg
            viewBox="0 0 24 34"
            className="h-9 w-6"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 2 V22"
              stroke="#FFC861"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <polygon points="5,20 12,32 19,20" fill="#FFE2A0" />
          </svg>

          <div className="flex w-full max-w-md flex-col gap-5">
            <div className="rounded-2xl border-2 border-[#FFC861] bg-[#0B1F44]/85 p-5 shadow-[0_0_20px_rgba(255,200,97,0.3)]">
              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FFC861]/60 bg-[#04122B]">
                  <Calendar
                    className="h-4 w-4 text-[#FFC861]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Booking Channels
                  </h3>
                  <p className="text-xs text-white/90">
                    OTAs, Travel Portals &amp; Partner Networks
                  </p>
                </div>
              </div>
              {SHOW_CHANNEL_LOGOS ? (
                <div className="mt-3">
                  <Image
                    src="/starlight-booking-channel-logos-transparent.webp"
                    alt="Booking.com, Airbnb, Agoda and more"
                    width={2488}
                    height={672}
                    sizes="320px"
                    className="h-12 w-auto max-w-full object-contain object-left"
                  />
                </div>
              ) : null}
            </div>

            <div className="rounded-2xl border-2 border-[#FFC861] bg-[#0B1F44]/85 p-5 shadow-[0_0_20px_rgba(255,200,97,0.3)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#FFC861]/60 bg-[#04122B]">
                    <Users
                      className="h-4 w-4 text-[#FFC861]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Travellers
                    </h3>
                    <p className="text-xs text-white/90">
                      Reach more guests across web and mobile
                    </p>
                  </div>
                </div>
                <Image
                  src="/starlight-website-mobile-mockup.webp"
                  alt="Starlight website and mobile app"
                  width={1752}
                  height={897}
                  sizes="84px"
                  className="hidden sm:block h-11 w-auto object-contain brightness-110 saturate-110"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Cards */}
        <div
          onPointerLeave={handleRowPointerLeave}
          onBlur={handleRowBlur}
          className="mt-[clamp(36px,5.5vw,64px)] grid grid-cols-1 gap-[clamp(16px,2.5vw,28px)] sm:grid-cols-2"
        >
          {CAPABILITY_CARDS.map((card, index) => {
            const Icon = card.icon;
            const isActive = activeIndex === index;
            const isHovered = hoveredIndex === index;
            return (
              <article
                key={card.number}
                tabIndex={0}
                onPointerEnter={(e) => handleCardPointerEnter(index, e)}
                onPointerDown={(e) => handleCardPointerDown(index, e)}
                onClick={() => {
                  setActiveIndex(index);
                  setTapPausedUntil(Date.now() + TAP_PAUSE_MS);
                }}
                onFocus={() => handleCardFocus(index)}
                style={{
                  transform: isHovered ? "translateY(-4px)" : "translateY(0px)",
                }}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-white/35 bg-[#0B1F44]/75 p-6 transition-transform duration-500 ease-out outline-none focus-visible:ring-2 focus-visible:ring-[#FFC861]"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-2xl border-[3px] border-[#FFC861] bg-[#0F2A5A]/95 shadow-[0_0_24px_rgba(255,200,97,0.4)] transition-opacity duration-500 ease-out ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
                <div className="relative z-10 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FFC861]/60 bg-[#04122B]">
                    <Icon className="h-5 w-5 text-[#FFC861]" aria-hidden="true" />
                  </div>
                  <h3
                    className={`font-serif text-xl font-medium transition-colors duration-500 ease-out ${
                      isActive ? "text-[#FFC861]" : "text-white"
                    }`}
                  >
                    {card.title}
                  </h3>
                </div>
                <p className="relative z-10 mt-3 text-sm leading-relaxed text-white/95">
                  {card.description}
                </p>

                {isActive && !prefersReducedMotion && (
                  <div
                    key={`mobile-progress-${activeIndex}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] origin-left bg-[#FFC861]"
                    style={{
                      animation: `cardProgressFill ${CYCLE_MS}ms linear 1 forwards`,
                      animationPlayState: isPaused ? "paused" : "running",
                    }}
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
