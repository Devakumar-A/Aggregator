"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

interface ChallengeCard {
  number: string;
  title: string;
  description: string;
}

const CHALLENGE_CARDS: ChallengeCard[] = [
  {
    number: "01",
    title: "Limited Visibility",
    description: "Harder to reach new travellers.",
  },
  {
    number: "02",
    title: "Multiple Channels",
    description: "Too many platforms to manage.",
  },
  {
    number: "03",
    title: "Rates and Inventory",
    description: "Updates must stay consistent.",
  },
  {
    number: "04",
    title: "Reservations",
    description: "Bookings are hard to track.",
  },
];

function ChallengeIcon({ index, isActive }: { index: number; isActive: boolean }) {
  const strokePrimary = isActive ? "#FFFFFF" : "#0B1529";
  const strokeGold = "#E9BC6C";
  const surfaceFill = isActive ? "#0B1529" : "#FFFDF9";

  const iconClasses =
    "h-[72px] w-[72px] [@media(min-height:780px)]:h-24 [@media(min-height:780px)]:w-24 shrink-0 transition-colors duration-[350ms] ease-out";

  switch (index) {
    case 0:
      // 01: Hotel buildings with a location pin (soft depth)
      return (
        <svg viewBox="0 0 80 80" className={iconClasses} fill="none" aria-hidden="true">
          <ellipse cx="38" cy="68" rx="26" ry="4" fill={strokeGold} fillOpacity="0.16" />
          <rect
            x="10"
            y="30"
            width="24"
            height="36"
            rx="2.5"
            fill={surfaceFill}
            stroke={strokePrimary}
            strokeWidth="1.5"
            className="transition-colors duration-[350ms] ease-out"
          />
          <rect
            x="32"
            y="20"
            width="26"
            height="46"
            rx="2.5"
            fill={surfaceFill}
            stroke={strokePrimary}
            strokeWidth="1.5"
            className="transition-colors duration-[350ms] ease-out"
          />
          <line x1="16" y1="38" x2="28" y2="38" stroke={strokeGold} strokeWidth="1.6" />
          <line x1="16" y1="46" x2="28" y2="46" stroke={strokeGold} strokeWidth="1.6" />
          <line x1="16" y1="54" x2="28" y2="54" stroke={strokeGold} strokeWidth="1.6" />
          <line x1="39" y1="29" x2="51" y2="29" stroke={strokeGold} strokeWidth="1.6" />
          <line x1="39" y1="37" x2="51" y2="37" stroke={strokeGold} strokeWidth="1.6" />
          <line x1="39" y1="45" x2="51" y2="45" stroke={strokeGold} strokeWidth="1.6" />
          <rect x="41" y="54" width="8" height="12" rx="1" stroke={strokeGold} strokeWidth="1.4" />
          {/* Location Pin */}
          <path
            d="M62 12C56.5 12 52 16.5 52 22C52 29.4 62 40 62 40C62 40 72 29.4 72 22C72 16.5 67.5 12 62 12Z"
            fill={surfaceFill}
            stroke={strokeGold}
            strokeWidth="1.75"
            className="transition-colors duration-[350ms] ease-out"
          />
          <circle cx="62" cy="22" r="3" fill={strokeGold} />
        </svg>
      );
    case 1:
      // 02: Two browser windows, "OTA" on the front one, curved exchange arrows
      return (
        <svg viewBox="0 0 80 80" className={iconClasses} fill="none" aria-hidden="true">
          <ellipse cx="40" cy="68" rx="26" ry="4" fill={strokeGold} fillOpacity="0.16" />
          {/* Back window */}
          <rect
            x="8"
            y="14"
            width="38"
            height="28"
            rx="4"
            fill={surfaceFill}
            stroke={strokePrimary}
            strokeWidth="1.5"
            className="transition-colors duration-[350ms] ease-out"
          />
          <line x1="8" y1="22" x2="46" y2="22" stroke={strokePrimary} strokeOpacity="0.35" strokeWidth="1.3" />
          <circle cx="14" cy="18" r="1.3" fill={strokeGold} />
          <circle cx="19" cy="18" r="1.3" fill={strokeGold} />
          {/* Front OTA window */}
          <rect
            x="28"
            y="32"
            width="42"
            height="32"
            rx="4"
            fill={surfaceFill}
            stroke={strokeGold}
            strokeWidth="1.6"
            className="transition-colors duration-[350ms] ease-out"
          />
          <line x1="28" y1="40" x2="70" y2="40" stroke={strokeGold} strokeOpacity="0.55" strokeWidth="1.3" />
          <text
            x="49"
            y="56"
            textAnchor="middle"
            fill={strokePrimary}
            fontSize="11"
            fontWeight="700"
            letterSpacing="1"
            className="transition-colors duration-[350ms] ease-out"
          >
            OTA
          </text>
          {/* Curved exchange arrows */}
          <path d="M54 16 C 64 16, 68 21, 67 27" stroke={strokeGold} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M63 24 L 67 28 L 71 23" stroke={strokeGold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 61 C 14 61, 10 56, 11 49" stroke={strokeGold} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7 52 L 11 48 L 15 53" stroke={strokeGold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 2:
      // 03: Two room rows with bed symbols and a gold check circle
      return (
        <svg viewBox="0 0 80 80" className={iconClasses} fill="none" aria-hidden="true">
          <ellipse cx="38" cy="68" rx="26" ry="4" fill={strokeGold} fillOpacity="0.16" />
          {/* Room row 1 */}
          <rect
            x="8"
            y="16"
            width="52"
            height="20"
            rx="4"
            fill={surfaceFill}
            stroke={strokePrimary}
            strokeWidth="1.5"
            className="transition-colors duration-[350ms] ease-out"
          />
          <path d="M15 30 V23 H25 V30 M15 27 H31 V30" stroke={strokeGold} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="36" y1="26" x2="52" y2="26" stroke={strokePrimary} strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Room row 2 */}
          <rect
            x="8"
            y="42"
            width="52"
            height="20"
            rx="4"
            fill={surfaceFill}
            stroke={strokePrimary}
            strokeWidth="1.5"
            className="transition-colors duration-[350ms] ease-out"
          />
          <path d="M15 56 V49 H25 V56 M15 53 H31 V56" stroke={strokeGold} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="36" y1="52" x2="52" y2="52" stroke={strokePrimary} strokeOpacity="0.4" strokeWidth="1.6" />
          {/* Gold check circle */}
          <circle
            cx="61"
            cy="39"
            r="11.5"
            fill={surfaceFill}
            stroke={strokeGold}
            strokeWidth="1.75"
            className="transition-colors duration-[350ms] ease-out"
          />
          <path d="M56 39 L59.5 42.5 L66.5 35.5" stroke={strokeGold} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      // 04: Calendar with a bell
      return (
        <svg viewBox="0 0 80 80" className={iconClasses} fill="none" aria-hidden="true">
          <ellipse cx="38" cy="68" rx="26" ry="4" fill={strokeGold} fillOpacity="0.16" />
          <rect
            x="10"
            y="18"
            width="48"
            height="44"
            rx="5"
            fill={surfaceFill}
            stroke={strokePrimary}
            strokeWidth="1.5"
            className="transition-colors duration-[350ms] ease-out"
          />
          <line x1="10" y1="30" x2="58" y2="30" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="22" y1="12" x2="22" y2="22" stroke={strokeGold} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="46" y1="12" x2="46" y2="22" stroke={strokeGold} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="22" cy="40" r="2" fill={strokePrimary} />
          <circle cx="34" cy="40" r="2" fill={strokePrimary} />
          <circle cx="22" cy="51" r="2" fill={strokePrimary} />
          {/* Bell badge */}
          <circle
            cx="59"
            cy="52"
            r="13"
            fill={surfaceFill}
            stroke={strokeGold}
            strokeWidth="1.75"
            className="transition-colors duration-[350ms] ease-out"
          />
          <path
            d="M59 44 C55.6 44 53.5 46.5 53.5 50 V54 L51.5 56 H66.5 L64.5 54 V50 C64.5 46.5 62.4 44 59 44Z"
            stroke={strokeGold}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="59" cy="58.5" r="1.3" fill={strokeGold} />
        </svg>
      );
  }
}

export function ChallengesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const resetTimerRef = useRef<number | null>(null);
  const isTouchSelectionRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const clearResetTimer = () => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearResetTimer();
  }, []);

  const handleRowPointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    clearResetTimer();
  };

  const handleRowPointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || isTouchSelectionRef.current) return;
    clearResetTimer();
    resetTimerRef.current = window.setTimeout(() => {
      setActiveIndex(0);
      resetTimerRef.current = null;
    }, 250);
  };

  const handleCardPointerEnter = (
    index: number,
    e: React.PointerEvent<HTMLElement>
  ) => {
    if (e.pointerType === "touch") return;
    isTouchSelectionRef.current = false;
    clearResetTimer();
    setActiveIndex(index);
  };

  const handleCardPointerDown = (
    index: number,
    e: React.PointerEvent<HTMLElement>
  ) => {
    if (e.pointerType === "touch") {
      isTouchSelectionRef.current = true;
      clearResetTimer();
      setActiveIndex(index);
    }
  };

  const handleCardFocus = (index: number) => {
    clearResetTimer();
    setActiveIndex(index);
  };

  const handleRowBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (
      !e.currentTarget.contains(e.relatedTarget as Node | null) &&
      !isTouchSelectionRef.current
    ) {
      clearResetTimer();
      setActiveIndex(0);
    }
  };

  return (
    <section
      id="challenges"
      aria-labelledby="challenges-heading"
      className="relative z-20 w-full scroll-mt-[82px] overflow-hidden bg-[#FBF6EF] pt-[clamp(60px,8vw,112px)] pb-[clamp(64px,10vw,144px)] text-[#101C35]"
    >
      {/* Desktop Top-Right Hotel Image (45% to right edge, full colour & sharp) */}
      <div className="pointer-events-none hidden lg:block absolute right-0 top-0 z-0 w-[55%] h-[480px] overflow-hidden">
        <div
          className="relative h-full w-full"
          style={{ clipPath: "url(#challengesHotelCurve)" }}
        >
          <Image
            src="/section2.webp"
            alt="Luxury resort hotel exterior at dusk"
            fill
            sizes="55vw"
            className="object-cover object-center"
          />
          {/* Fade only bottom 30% */}
          <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#FBF6EF] to-transparent" />
          {/* Narrow left edge fade */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#FBF6EF]/90 to-transparent" />
        </div>

        {/* SVG clipPath + smooth gold sweep from 64% (top) down-left to 53% (bottom) */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="challengesHotelCurve" clipPathUnits="objectBoundingBox">
              {/* 64% of section = 34.5% of photo container; 53% of section = 14.5% */}
              <path d="M 0.345 0 Q 0.22 0.48 0.145 1 L 1 1 L 1 0 Z" />
            </clipPath>
            <filter id="challengesArcGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="1.1" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d="M 34.5 0 Q 22 48 14.5 100"
            fill="none"
            stroke="#E9BC6C"
            strokeWidth="0.55"
            filter="url(#challengesArcGlow)"
          />
        </svg>
      </div>

      {/* Main Content Container (~5% side padding, max-width 1672px) */}
      <div className="relative z-10 mx-auto w-full max-w-[1672px] px-[5%]">
        {/* Header Copy */}
        <div className="max-w-[700px]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E9BC6C]/60 bg-[#E9BC6C]/20 px-4 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#8A6220]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A6220]">
              THE CHALLENGE
            </span>
          </div>

          <h2
            id="challenges-heading"
            className="mt-[clamp(16px,2vw,28px)] font-serif text-[clamp(2.1rem,5.2vh,3.85rem)] font-medium leading-[1.04] tracking-[-0.02em] text-[#101C35]"
          >
            <span className="block">Running a Hotel Is Complex.</span>
            <span className="block italic text-[#8A6220]">
              Being Online Shouldn&apos;t Be.
            </span>
          </h2>

          <p className="mt-[clamp(16px,2vw,28px)] max-w-[700px] text-base sm:text-lg lg:text-[clamp(1rem,2.1vh,1.35rem)] leading-[1.45] text-[#101C35]/85">
            One connected platform keeps it simple.
          </p>
        </div>

        {/* Mobile / Tablet Image (< 1024px) */}
        <div className="relative mt-6 lg:hidden h-[220px] sm:h-[280px] w-full overflow-hidden rounded-[18px] border border-[#E9BC6C]/50">
          <Image
            src="/section2.webp"
            alt="Luxury resort hotel exterior at dusk"
            fill
            sizes="(max-width: 1023px) 90vw, 55vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#FBF6EF] to-transparent" />
        </div>

        {/* Four Cards Row */}
        <div
          onPointerEnter={handleRowPointerEnter}
          onPointerLeave={handleRowPointerLeave}
          onBlur={handleRowBlur}
          className="mt-[clamp(32px,5.5vw,80px)] grid grid-cols-1 gap-[clamp(20px,2.8vw,40px)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {CHALLENGE_CARDS.map((card, index) => {
            const isActive = activeIndex === index;
            return (
              /* Separate entrance wrapper so it never replays or fights hover */
              <motion.div
                key={card.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <article
                  tabIndex={0}
                  onPointerEnter={(e) => handleCardPointerEnter(index, e)}
                  onPointerDown={(e) => handleCardPointerDown(index, e)}
                  onClick={() => setActiveIndex(index)}
                  onFocus={() => handleCardFocus(index)}
                  style={{
                    transform: isActive ? "translateY(-6px)" : "translateY(0px)",
                  }}
                  className="relative flex min-h-[250px] lg:h-[340px] flex-col justify-between overflow-hidden rounded-[18px] border border-[#101C35]/12 bg-[#FFFDF9] p-[clamp(24px,2.8vw,40px)] shadow-[0_10px_28px_rgba(16,28,53,0.05)] transition-transform duration-[350ms] ease-out outline-none focus-visible:ring-2 focus-visible:ring-[#E9BC6C]"
                >
                  {/* Absolute Active Layer (crossfades opacity only) */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 rounded-[18px] bg-[#0B1529] ring-1 ring-inset ring-[#E9BC6C] shadow-[0_18px_42px_rgba(11,21,41,0.22),0_0_24px_rgba(233,188,108,0.28)] transition-opacity duration-[350ms] ease-out ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <svg
                      viewBox="0 0 360 120"
                      preserveAspectRatio="none"
                      className="absolute inset-x-0 bottom-0 h-24 w-full opacity-35"
                      fill="none"
                    >
                      <path
                        d="M0 80 C 90 50, 180 105, 270 72 C 310 58, 340 68, 360 62"
                        stroke="#E9BC6C"
                        strokeWidth="1"
                      />
                      <path
                        d="M0 98 C 100 70, 190 118, 280 88 C 320 75, 345 84, 360 80"
                        stroke="#E9BC6C"
                        strokeWidth="0.9"
                      />
                    </svg>
                  </div>

                  {/* Top Row: Number + 96px/72px Line Illustration */}
                  <div className="relative z-10 flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`block font-sans text-sm font-semibold tracking-[0.18em] transition-colors duration-[350ms] ease-out ${
                          isActive ? "text-[#E9BC6C]" : "text-[#8A6220]"
                        }`}
                      >
                        {card.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mt-1.5 block h-[2px] w-7 bg-[#E9BC6C]"
                      />
                    </div>

                    <ChallengeIcon index={index} isActive={isActive} />
                  </div>

                  {/* Bottom Row: Serif Title + Minimal Description */}
                  <div className="relative z-10">
                    <h3
                      className={`font-serif text-[23px] [@media(min-height:780px)]:text-[26px] font-medium leading-[1.12] transition-colors duration-[350ms] ease-out ${
                        isActive ? "text-white" : "text-[#101C35]"
                      }`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm leading-snug transition-colors duration-[350ms] ease-out ${
                        isActive ? "text-white/80" : "text-[#101C35]/75"
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Subtle but visible flowing gold wave lines along the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 overflow-hidden"
      >
        <svg
          viewBox="0 0 1672 64"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <path
            d="M0 36 C 320 10, 620 58, 960 30 C 1260 8, 1480 46, 1672 24"
            stroke="#E9BC6C"
            strokeOpacity="0.55"
            strokeWidth="1.15"
          />
          <path
            d="M0 48 C 360 24, 660 64, 1000 40 C 1290 18, 1500 54, 1672 38"
            stroke="#8A6220"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        </svg>
      </div>
    </section>
  );
}
