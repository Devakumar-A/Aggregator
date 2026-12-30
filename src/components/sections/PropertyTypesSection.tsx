"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface PropertyShowcaseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  /** Per-image scale & vertical offset so all 4 buildings match visually and touch their platforms */
  baseScale: number;
  offsetY: number;
}

const PROPERTY_TYPES: PropertyShowcaseItem[] = [
  {
    id: "independent-hotels",
    title: "Independent Hotels",
    description: "Your brand, with wider reach.",
    image: "/property-hotel.webp",
    alt: "Independent hotel building",
    width: 1672,
    height: 941,
    baseScale: 1.04,
    offsetY: 2,
  },
  {
    id: "boutique-hotels",
    title: "Boutique Hotels",
    description: "Let your character stand out.",
    image: "/property-boutique.webp",
    alt: "Boutique hotel building",
    width: 1671,
    height: 941,
    baseScale: 1.02,
    offsetY: 3,
  },
  {
    id: "resorts",
    title: "Resorts",
    description: "Showcase the whole experience.",
    image: "/property-resort.webp",
    alt: "Resort property with palm trees",
    width: 1671,
    height: 941,
    baseScale: 0.98,
    offsetY: 4,
  },
  {
    id: "homestays",
    title: "Homestays and Guest Houses",
    description: "Welcome more travellers.",
    image: "/property-homestay.webp",
    alt: "Homestay and guest house property",
    width: 1671,
    height: 941,
    baseScale: 0.98,
    offsetY: 5,
  },
];

const CYCLE_MS = 3000;
const TAP_PAUSE_MS = 6000;

const SPARKLES = [
  { left: "16%", top: "24%", size: 3 },
  { left: "34%", top: "18%", size: 2 },
  { left: "58%", top: "22%", size: 3 },
  { left: "78%", top: "16%", size: 2.5 },
  { left: "88%", top: "32%", size: 2 },
  { left: "12%", top: "40%", size: 2 },
] as const;

export function PropertyTypesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [tapPausedUntil, setTapPausedUntil] = useState<number>(0);
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [isDesktop, setIsDesktop] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const updateDesktop = () => setIsDesktop(mqDesktop.matches);
    updateDesktop();
    mqDesktop.addEventListener("change", updateDesktop);
    return () => mqDesktop.removeEventListener("change", updateDesktop);
  }, []);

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
    prefersReducedMotion || !isInView || !isTabVisible || !isDesktop;

  useEffect(() => {
    clearTimer();
    if (isSystemPaused || isHoverOrFocusPaused) return;

    const now = Date.now();
    const delay = tapPausedUntil > now ? tapPausedUntil - now : CYCLE_MS;

    timerRef.current = window.setTimeout(() => {
      if (tapPausedUntil > Date.now()) {
        setTapPausedUntil(0);
      } else {
        setActiveIndex((prev) => (prev + 1) % PROPERTY_TYPES.length);
      }
    }, delay);

    return () => clearTimer();
  }, [activeIndex, isSystemPaused, isHoverOrFocusPaused, tapPausedUntil]);

  const handleCardPointerMove = (
    index: number,
    e: React.PointerEvent<HTMLElement>
  ) => {
    if (
      prefersReducedMotion ||
      !isDesktop ||
      e.pointerType !== "mouse" ||
      activeIndex !== index
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    // Max 4 degrees tilt
    setTilt({
      rotateX: Number((-normY * 8).toFixed(2)),
      rotateY: Number((normX * 8).toFixed(2)),
    });
  };

  return (
    <section
      ref={sectionRef}
      id="properties"
      aria-labelledby="properties-heading"
      className="relative z-20 w-full scroll-mt-[82px] overflow-hidden bg-[#0B1529] pt-[clamp(96px,10vh,118px)] pb-[clamp(32px,5vh,52px)] text-white"
    >
      {/* Top Curved Edge joining Section 7 (#FFFFFF) to Section 8 (#0B1529) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 sm:h-14 w-full overflow-hidden"
      >
        <svg
          viewBox="0 0 1672 56"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <defs>
            <filter
              id="propsTopArcGlow"
              filterUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="1672"
              height="56"
            >
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path d="M0 0 L1672 0 L1672 10 Q 836 56 0 10 Z" fill="#FFFFFF" />
          <path
            d="M0 10 Q 836 56 1672 10"
            stroke="#E9BC6C"
            strokeWidth="1.75"
            filter="url(#propsTopArcGlow)"
          />
        </svg>
      </div>

      {/* Soft gold spotlight from above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_at_50%_15%,_rgba(233,188,108,0.16)_0%,_rgba(11,21,41,0)_68%)]"
      />

      {/* Faint sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {SPARKLES.map((sp, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#FFE2A0]/45"
            style={{
              left: sp.left,
              top: sp.top,
              width: `${sp.size}px`,
              height: `${sp.size}px`,
            }}
          />
        ))}
      </div>

      {/* Subtle reflective floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#060D1C] via-[#060D1C]/60 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centred Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E9BC6C]/55 bg-[#E9BC6C]/12 px-4 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#E9BC6C]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E9BC6C]">
              WHO CAN PARTNER
            </span>
          </div>

          <h2
            id="properties-heading"
            className="mt-3 font-serif text-[clamp(2rem,4.2vh,3.35rem)] font-medium leading-[1.08] tracking-[-0.02em] text-white lg:whitespace-nowrap"
          >
            <span>Built for Your </span>
            <span className="italic text-[#E9BC6C]">Kind of Property.</span>
          </h2>
        </div>

        {/* ================================================================= */}
        {/* FOUR EQUAL COLUMNS (4 desktop, 2x2 tablet, 1 mobile)              */}
        {/* ================================================================= */}
        <div
          onPointerLeave={(e) => {
            if (e.pointerType !== "touch") {
              setHoveredIndex(null);
              setTilt({ rotateX: 0, rotateY: 0 });
            }
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setFocusedIndex(null);
            }
          }}
          className="mt-8 lg:mt-[clamp(28px,5vh,52px)] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 items-end"
        >
          {PROPERTY_TYPES.map((item, index) => {
            const isActive =
              prefersReducedMotion || !isDesktop
                ? false
                : activeIndex === index;
            const isDimmed =
              !prefersReducedMotion && isDesktop && activeIndex !== index;

            return (
              <article
                key={item.id}
                tabIndex={0}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch") {
                    setHoveredIndex(index);
                    setActiveIndex(index);
                  }
                }}
                onPointerMove={(e) => handleCardPointerMove(index, e)}
                onPointerLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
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
                className={`relative flex flex-col items-center text-center outline-none transition-opacity duration-500 ${
                  isDimmed ? "opacity-80" : "opacity-100"
                }`}
              >
                {/* Stage Box: Arch + Building + Platform + Reflection (exact same baseline) */}
                <div
                  className="relative flex h-[220px] sm:h-[235px] lg:h-[clamp(210px,31vh,290px)] w-full items-end justify-center"
                  style={{ perspective: "900px" }}
                >
                  {/* Gold light beam shining down when active */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-[14%] -top-6 bottom-6 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(233,188,108,0.26) 0%, rgba(233,188,108,0.08) 65%, transparent 100%)",
                      clipPath: "polygon(22% 0%, 78% 0%, 100% 100%, 0% 100%)",
                    }}
                  />

                  {/* 1. Tall Glass Arch behind (narrower than building) */}
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.15 + index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`pointer-events-none absolute bottom-5 w-[64%] h-[82%] rounded-t-full border backdrop-blur-md transition-all duration-500 ${
                      isActive || prefersReducedMotion
                        ? "border-[#E9BC6C] bg-[#132952]/75 shadow-[0_0_26px_rgba(233,188,108,0.3)]"
                        : "border-[#E9BC6C]/40 bg-[#102244]/55"
                    }`}
                  />

                  {/* 3. Elliptical Platform with Bright Gold Rim & Glow (shared baseline) */}
                  <motion.div
                    aria-hidden="true"
                    initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`pointer-events-none absolute bottom-3 h-7 w-[84%] rounded-[100%] border-2 bg-[radial-gradient(ellipse_at_center,_rgba(233,188,108,0.32)_0%,_rgba(11,21,41,0.92)_72%)] transition-all duration-500 ${
                      isActive || prefersReducedMotion
                        ? "border-[#FFE2A0] shadow-[0_0_26px_rgba(233,188,108,0.65)]"
                        : "border-[#E9BC6C]/70 shadow-[0_0_16px_rgba(233,188,108,0.28)]"
                    }`}
                  />

                  {/* Sweeping Light Ring Pulse around Platform when active */}
                  {isActive && !prefersReducedMotion && (
                    <motion.div
                      key={`ring-sweep-${activeIndex}`}
                      aria-hidden="true"
                      initial={{ opacity: 0.9, scale: 0.85 }}
                      animate={{ opacity: 0, scale: 1.15 }}
                      transition={{ duration: 0.95, ease: "easeOut" }}
                      className="pointer-events-none absolute bottom-3 h-7 w-[84%] rounded-[100%] border-2 border-[#FFE2A0]"
                    />
                  )}

                  {/* 4. Faint Reflection below the Platform */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 h-4 w-[76%] rounded-[100%] bg-[radial-gradient(ellipse_at_center,_rgba(233,188,108,0.26)_0%,_transparent_75%)] blur-sm"
                  />

                  {/* 2. Building Image in Front (wider than arch, breaks out above & beside) */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.35 + index * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative z-10 w-full flex items-end justify-center pb-4"
                  >
                    <div
                      className="relative w-full transition-transform duration-500 ease-out"
                      style={{
                        transform: prefersReducedMotion
                          ? `translateY(${item.offsetY}px) scale(${item.baseScale})`
                          : isActive
                            ? `translateY(${item.offsetY - 14}px) scale(${(
                                item.baseScale * 1.08
                              ).toFixed(3)}) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
                            : `translateY(${item.offsetY}px) scale(${item.baseScale})`,
                      }}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={item.width}
                        height={item.height}
                        sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 90vw"
                        className="h-auto w-full object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.6)]"
                      />
                    </div>
                  </motion.div>
                </div>

                {/* 5. Name (Cormorant) & One Line Underneath (aligned start height) */}
                <div className="mt-4 min-h-[64px]">
                  <h3
                    className={`font-serif text-xl sm:text-2xl font-medium leading-tight transition-colors duration-400 ${
                      isActive ? "text-[#E9BC6C]" : "text-white"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/80">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Centred CTA Button */}
        <div className="mt-6 lg:mt-[clamp(18px,3vh,32px)] flex justify-center">
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E9BC6C] px-7 py-3.5 text-sm font-semibold text-[#0B1529] shadow-[0_0_24px_rgba(233,188,108,0.3)] transition-colors duration-200 hover:bg-[#FFE2A0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9BC6C]"
          >
            <span>List Your Property</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
