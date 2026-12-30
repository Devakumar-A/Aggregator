"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  BarChart3,
  CalendarCheck,
  CalendarRange,
  ClipboardList,
  Laptop,
  Network,
  Smartphone,
} from "lucide-react";

interface PlatformModule {
  id: string;
  label: string;
  callout: string;
  icon: typeof Laptop;
}

const PLATFORM_MODULES: PlatformModule[] = [
  {
    id: "website",
    label: "Website",
    callout: "Website",
    icon: Laptop,
  },
  {
    id: "mobile-app",
    label: "Mobile App",
    callout: "Mobile App",
    icon: Smartphone,
  },
  {
    id: "booking-engine",
    label: "Booking Engine",
    callout: "Booking Engine",
    icon: CalendarCheck,
  },
  {
    id: "inventory",
    label: "Inventory System",
    callout: "Inventory System",
    icon: CalendarRange,
  },
  {
    id: "channel-manager",
    label: "Channel Manager",
    callout: "Channel Manager — Sync where integrations are supported.",
    icon: Network,
  },
  {
    id: "reservations",
    label: "Reservations",
    callout: "Reservations",
    icon: ClipboardList,
  },
  {
    id: "reporting",
    label: "Reporting",
    callout: "Reporting",
    icon: BarChart3,
  },
];

const CYCLE_MS = 2500;
const TAP_PAUSE_MS = 6000;

function TargetHighlight({
  active,
  callout,
  roundedClass = "rounded-xl",
}: {
  active: boolean;
  callout: string;
  roundedClass?: string;
}) {
  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 ${roundedClass} border-[3px] border-[#D4A84F] bg-[#D4A84F]/10 shadow-[0_0_26px_rgba(212,168,79,0.55)] transition-opacity duration-[400ms] ease-out ${active ? "opacity-100" : "opacity-0"
          }`}
      />
      <div
        aria-hidden={!active}
        className={`pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#D4A84F] bg-[#0B1529] px-3 py-1 text-xs font-medium text-[#E9BC6C] shadow-lg transition-opacity duration-[400ms] ease-out ${active ? "opacity-100" : "opacity-0"
          }`}
      >
        {callout}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-[#D4A84F]"
        />
      </div>
    </>
  );
}

function ManagementDashboard({
  activeId,
  showHighlights,
}: {
  activeId: string;
  showHighlights: boolean;
}) {
  const isInv = showHighlights && activeId === "inventory";
  const isChan = showHighlights && activeId === "channel-manager";
  const isRes = showHighlights && activeId === "reservations";
  const isRep = showHighlights && activeId === "reporting";

  return (
    <div className="w-full rounded-2xl border border-[#D4A84F]/45 bg-[#0B1529] p-3 text-white shadow-[0_24px_56px_rgba(16,28,53,0.28)]">
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
        </div>
        <span className="rounded-full border border-[#D4A84F]/45 bg-[#132547] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#E9BC6C]">
          Illustrative
        </span>
      </div>

      {/* Browser Body: Sidebar + 4 Modules */}
      <div className="mt-2.5 grid grid-cols-12 gap-2.5">
        {/* Sidebar */}
        <div className="hidden sm:flex col-span-2 flex-col gap-1.5 rounded-xl border border-white/10 bg-[#0F1E3A] p-2">
          {["Rooms", "Channels", "Bookings", "Reports"].map((item) => (
            <span
              key={item}
              className="rounded-md bg-white/5 px-2 py-1 text-[10px] font-medium text-white/75 truncate"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Main 2x2 Dashboard Grid */}
        <div className="col-span-12 sm:col-span-10 grid grid-cols-2 gap-2">
          {/* Top-Left: Room Calendar (Inventory System) */}
          <div
            className={`relative rounded-xl border border-white/10 bg-[#0F1E3A]/95 p-2.5 ${isInv ? "z-30" : "z-0"
              }`}
          >
            <TargetHighlight
              active={isInv}
              callout="Inventory System"
              roundedClass="rounded-xl"
            />
            <div className="relative z-20">
              <span className="block text-[11px] font-semibold text-[#E9BC6C]">
                Room Calendar
              </span>
              <div className="mt-1.5 space-y-1 text-[10px]">
                {["Deluxe", "Suite"].map((rm, idx) => (
                  <div
                    key={rm}
                    className="flex items-center justify-between rounded bg-[#0B1529] px-2 py-1"
                  >
                    <span className="text-white/95">{rm}</span>
                    <span className="text-[#E9BC6C]">
                      {idx === 0 ? "Open" : "Booked"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top-Right: Channel Panel (Channel Manager) */}
          <div
            className={`relative rounded-xl border border-white/10 bg-[#0F1E3A]/95 p-2.5 ${isChan ? "z-30" : "z-0"
              }`}
          >
            <TargetHighlight
              active={isChan}
              callout="Channel Manager — Sync where integrations are supported."
              roundedClass="rounded-xl"
            />
            <div className="relative z-20">
              <span className="block text-[11px] font-semibold text-[#E9BC6C]">
                Channels
              </span>
              <div className="mt-1.5 space-y-1 text-[10px]">
                {["Web Portal", "Stay Network"].map((ch) => (
                  <div
                    key={ch}
                    className="flex items-center justify-between rounded bg-[#0B1529] px-2 py-1"
                  >
                    <span className="text-white/95">{ch}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E9BC6C]" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom-Left: Booking List (Reservations) */}
          <div
            className={`relative rounded-xl border border-white/10 bg-[#0F1E3A]/95 p-2.5 ${isRes ? "z-30" : "z-0"
              }`}
          >
            <TargetHighlight
              active={isRes}
              callout="Reservations"
              roundedClass="rounded-xl"
            />
            <div className="relative z-20">
              <span className="block text-[11px] font-semibold text-[#E9BC6C]">
                Reservations
              </span>
              <div className="mt-1.5 space-y-1 text-[10px]">
                {[
                  { ref: "Stay A", st: "Confirmed" },
                  { ref: "Stay B", st: "Checked in" },
                ].map((b) => (
                  <div
                    key={b.ref}
                    className="flex items-center justify-between rounded bg-[#0B1529] px-2 py-1"
                  >
                    <span className="text-white/95">{b.ref}</span>
                    <span className="text-white/80">{b.st}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom-Right: Simple Chart (Reporting) */}
          <div
            className={`relative rounded-xl border border-white/10 bg-[#0F1E3A]/95 p-2.5 ${isRep ? "z-30" : "z-0"
              }`}
          >
            <TargetHighlight
              active={isRep}
              callout="Reporting"
              roundedClass="rounded-xl"
            />
            <div className="relative z-20">
              <span className="block text-[11px] font-semibold text-[#E9BC6C]">
                Reports
              </span>
              <svg
                viewBox="0 0 100 38"
                className="mt-1.5 h-9 w-full"
                fill="none"
                aria-hidden="true"
              >
                <rect x="8" y="18" width="14" height="18" rx="2" fill="#E9BC6C" fillOpacity="0.45" />
                <rect x="30" y="10" width="14" height="26" rx="2" fill="#E9BC6C" fillOpacity="0.7" />
                <rect x="52" y="14" width="14" height="22" rx="2" fill="#E9BC6C" fillOpacity="0.55" />
                <rect x="74" y="4" width="14" height="32" rx="2" fill="#E9BC6C" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MockupWithHighlights({
  activeId,
  showHighlights,
}: {
  activeId: string;
  showHighlights: boolean;
}) {
  return (
    <div className="relative aspect-[1752/897] w-full">
      <Image
        src="/starlight-website-mobile-mockup.webp"
        alt="Starlight website and mobile app"
        width={1752}
        height={897}
        sizes="(min-width: 1024px) 48vw, 92vw"
        className="h-full w-full object-contain drop-shadow-[0_18px_32px_rgba(16,28,53,0.25)]"
      />

      {/* 1. Website -> Laptop Screen */}
      <div
        className="pointer-events-none absolute"
        style={{ left: "17.2%", top: "7.2%", width: "57.8%", height: "74.2%" }}
      >
        <TargetHighlight
          active={showHighlights && activeId === "website"}
          callout="Website"
          roundedClass="rounded-lg"
        />
      </div>

      {/* 2. Mobile App -> Phone */}
      <div
        className="pointer-events-none absolute"
        style={{ left: "73.3%", top: "15.2%", width: "18.4%", height: "76.6%" }}
      >
        <TargetHighlight
          active={showHighlights && activeId === "mobile-app"}
          callout="Mobile App"
          roundedClass="rounded-[18px]"
        />
      </div>

      {/* 3. Booking Engine -> Search bar on the laptop */}
      <div
        className="pointer-events-none absolute"
        style={{ left: "20.0%", top: "62.8%", width: "53.0%", height: "15.8%" }}
      >
        <TargetHighlight
          active={showHighlights && activeId === "booking-engine"}
          callout="Booking Engine"
          roundedClass="rounded-xl"
        />
      </div>
    </div>
  );
}

export function PlatformShowcase() {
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
        setActiveIndex((prev) => (prev + 1) % PLATFORM_MODULES.length);
      }
    }, delay);

    return () => clearTimer();
  }, [activeIndex, isSystemPaused, isHoverOrFocusPaused, tapPausedUntil]);

  const activeModule = PLATFORM_MODULES[activeIndex];
  const isDashboardTargetActive =
    activeModule.id === "inventory" ||
    activeModule.id === "channel-manager" ||
    activeModule.id === "reservations" ||
    activeModule.id === "reporting";

  const floatAnim =
    !prefersReducedMotion && isInView && isTabVisible
      ? { y: [0, -5, 0] }
      : { y: 0 };

  return (
    <section
      ref={sectionRef}
      id="platform"
      aria-labelledby="platform-heading"
      className="relative z-20 w-full scroll-mt-[82px] overflow-hidden bg-gradient-to-b from-white to-[#FBF6EF] pt-[clamp(96px,10vh,114px)] pb-[clamp(32px,5vh,52px)] text-[#101C35]"
    >
      {/* Top Curved Edge joining Section 8 (#0B1529) to Section 9 (#FFFFFF) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 sm:h-12 w-full overflow-hidden"
      >
        <svg
          viewBox="0 0 1672 48"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <path d="M0 0 L1672 0 L1672 8 Q 836 48 0 8 Z" fill="#0B1529" />
          <path d="M0 8 Q 836 48 1672 8" stroke="#D4A84F" strokeWidth="1.75" />
        </svg>
      </div>

      {/* Soft gold ambient light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[52%] h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(212,168,79,0.16)_0%,_transparent_72%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centred Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D4A84F]/55 bg-[#D4A84F]/15 px-4 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#8A6220]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A6220]">
              OUR PLATFORM
            </span>
          </div>

          <h2
            id="platform-heading"
            className="mt-2.5 font-serif text-[clamp(2rem,4.2vh,3.25rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#101C35]"
          >
            <span className="block">Built Around Technology.</span>
            <span className="block italic text-[#8A6220]">
              Designed for Hospitality.
            </span>
          </h2>
        </div>

        {/* ================================================================= */}
        {/* DESKTOP LAYERED SHOWCASE (>= 1024px)                              */}
        {/* ================================================================= */}
        <div className="hidden lg:block relative mx-auto mt-5 w-full max-w-[1060px] h-[clamp(300px,43vh,400px)]">
          {/* Glowing Gold Platform Base */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[8%] bottom-1 h-11 rounded-[100%] border-2 border-[#D4A84F] bg-[radial-gradient(ellipse_at_center,_rgba(212,168,79,0.28)_0%,_rgba(251,246,239,0.9)_72%)] shadow-[0_0_28px_rgba(212,168,79,0.4)]"
          />

          {/* Behind, to the right: Management Dashboard (comes to front when a dashboard panel is active) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute right-[3%] top-[6%] w-[55%] ${isDashboardTargetActive ? "z-30" : "z-10"
              }`}
          >
            <motion.div
              animate={floatAnim}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <ManagementDashboard
                activeId={activeModule.id}
                showHighlights={!prefersReducedMotion}
              />
            </motion.div>
          </motion.div>

          {/* Front, left: Laptop & Phone Mockup */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute left-[2%] bottom-[8%] z-20 w-[50%]"
          >
            <motion.div
              animate={floatAnim}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.4,
              }}
            >
              <MockupWithHighlights
                activeId={activeModule.id}
                showHighlights={!prefersReducedMotion}
              />
            </motion.div>
          </motion.div>
        </div>

        {/* ================================================================= */}
        {/* MOBILE / TABLET (< 1024px): Mockup, then Dashboard                */}
        {/* ================================================================= */}
        <div className="mt-6 flex flex-col items-center gap-6 lg:hidden">
          <div className="w-full max-w-md pt-6">
            <MockupWithHighlights
              activeId={activeModule.id}
              showHighlights={!prefersReducedMotion}
            />
          </div>
          <div className="w-full max-w-lg pt-4">
            <ManagementDashboard
              activeId={activeModule.id}
              showHighlights={!prefersReducedMotion}
            />
          </div>
        </div>

        {/* ================================================================= */}
        {/* SEVEN CHIPS (one row desktop, two cols mobile)                    */}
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
          className="mx-auto mt-6 grid max-w-[1180px] grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:justify-center"
        >
          {PLATFORM_MODULES.map((mod, index) => {
            const Icon = mod.icon;
            const isActive = !prefersReducedMotion && activeIndex === index;
            const isLastOdd =
              PLATFORM_MODULES.length % 2 === 1 &&
              index === PLATFORM_MODULES.length - 1;

            return (
              <button
                key={mod.id}
                type="button"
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
                className={`inline-flex items-center justify-center gap-2 rounded-full border px-3.5 py-2 text-xs sm:text-sm font-medium transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#D4A84F] ${isLastOdd ? "col-span-2 sm:col-span-1" : ""
                  } ${isActive
                    ? "border-[#D4A84F] bg-[#0B1529] text-white shadow-[0_8px_20px_rgba(212,168,79,0.28)]"
                    : "border-[#D4A84F]/40 bg-white text-[#101C35] hover:border-[#D4A84F]"
                  }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${isActive ? "text-[#E9BC6C]" : "text-[#8A6220]"
                    }`}
                  aria-hidden="true"
                />
                <span>{mod.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
