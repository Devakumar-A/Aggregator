"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Camera,
  FileText,
  Globe,
} from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: typeof FileText;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Register",
    description: "Send us your property details.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Onboard",
    description: "We collect rooms, photos and rates.",
    icon: Camera,
  },
  {
    number: "03",
    title: "Go Live",
    description: "Your approved hotel appears on our website and app.",
    icon: Globe,
  },
  {
    number: "04",
    title: "Manage",
    description: "We handle the agreed bookings and distribution.",
    icon: CalendarCheck,
  },
  {
    number: "05",
    title: "Settle",
    description: "Payments are settled as per your agreement.",
    icon: BadgeCheck,
  },
];

const STEP_MS = 1200;
const HOLD_ALL_LIT_MS = 2000;
const FADE_OUT_MS = 600;

export function PartnershipProcess() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [litStep, setLitStep] = useState<number>(0);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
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
      { threshold: 0.2 }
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

  const isPaused =
    Boolean(prefersReducedMotion) ||
    !isInView ||
    !isTabVisible ||
    hoveredStep !== null;

  // Single timer for the 5-step loop: step 1..5 -> 2s hold -> 600ms fade -> repeat
  useEffect(() => {
    clearTimer();
    if (isPaused) return;

    if (isFadingOut) {
      timerRef.current = window.setTimeout(() => {
        setIsFadingOut(false);
        setLitStep(0);
      }, FADE_OUT_MS);
    } else if (litStep < PROCESS_STEPS.length - 1) {
      timerRef.current = window.setTimeout(() => {
        setLitStep((prev) => prev + 1);
      }, STEP_MS);
    } else {
      timerRef.current = window.setTimeout(() => {
        setIsFadingOut(true);
      }, HOLD_ALL_LIT_MS);
    }

    return () => clearTimer();
  }, [litStep, isFadingOut, isPaused]);

  const activeStep = hoveredStep ?? litStep;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative z-20 w-full scroll-mt-[82px] overflow-hidden bg-[#0B1529] pt-[clamp(96px,11vh,124px)] pb-[clamp(36px,5vh,64px)] text-white"
    >
      {/* Top Curved Edge joining Section 5 (#FBF6EF) to Section 6 (#0B1529) */}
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
              id="processTopArcGlow"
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
          <path d="M0 0 L1672 0 L1672 10 Q 836 56 0 10 Z" fill="#FBF6EF" />
          <path
            d="M0 10 Q 836 56 1672 10"
            stroke="#FFC861"
            strokeWidth="1.75"
            filter="url(#processTopArcGlow)"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centred Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFC861]/60 bg-[#FFC861]/12 px-4 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#FFC861]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FFC861]">
              HOW IT WORKS
            </span>
          </div>

          <h2
            id="how-it-works-heading"
            className="mt-3 font-serif text-[clamp(2.1rem,4.4vh,3.6rem)] font-medium leading-[1.06] tracking-[-0.02em] text-white"
          >
            <span className="block">Five Simple Steps.</span>
            <span className="block italic text-[#FFC861]">
              One Smooth Partnership.
            </span>
          </h2>
        </div>

        {/* Desktop 5-Column Horizontal Journey (>= 1024px) */}
        <div className="mt-8 lg:mt-[clamp(28px,5vh,56px)] hidden lg:grid lg:grid-cols-[1fr_64px_1fr_64px_1fr_64px_1fr_64px_1fr] items-start">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isCurrent =
              !prefersReducedMotion && !isFadingOut && activeStep === index;
            const isCompleted =
              prefersReducedMotion || (!isFadingOut && activeStep > index);
            const isLit = isCurrent || isCompleted;
            const arrowLit =
              prefersReducedMotion || (!isFadingOut && activeStep >= index + 1);

            return (
              <div key={step.number} className="contents">
                {/* Step Column */}
                <div
                  tabIndex={0}
                  onMouseEnter={() => {
                    setIsFadingOut(false);
                    setHoveredStep(index);
                    setLitStep(index);
                  }}
                  onMouseLeave={() => setHoveredStep(null)}
                  onFocus={() => {
                    setIsFadingOut(false);
                    setHoveredStep(index);
                    setLitStep(index);
                  }}
                  onBlur={() => setHoveredStep(null)}
                  style={{
                    transform: isCurrent ? "translateY(-6px)" : "translateY(0px)",
                  }}
                  className="group flex flex-col items-center text-center px-2 transition-transform duration-500 ease-out outline-none"
                >
                  <span
                    className={`text-xs font-semibold tracking-[0.2em] transition-colors duration-[600ms] ${
                      isLit ? "text-[#FFC861]" : "text-white/55"
                    }`}
                  >
                    {step.number}
                  </span>

                  {/* Gold-ringed Circle with Large Icon */}
                  <div
                    className={`mt-2.5 flex h-20 w-20 [@media(min-height:780px)]:h-24 [@media(min-height:780px)]:w-24 items-center justify-center rounded-full border-2 transition-all duration-[600ms] ${
                      isCurrent
                        ? "border-[#FFC861] bg-[#142952] shadow-[0_0_32px_rgba(255,200,97,0.55)]"
                        : isCompleted
                          ? "border-[#FFC861]/75 bg-[#102244] shadow-[0_0_16px_rgba(255,200,97,0.22)]"
                          : "border-white/25 bg-[#0E1B34]"
                    }`}
                  >
                    <Icon
                      className={`h-8 w-8 [@media(min-height:780px)]:h-9 [@media(min-height:780px)]:w-9 transition-colors duration-[600ms] ${
                        isLit ? "text-[#FFC861]" : "text-white/55"
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className={`mt-4 font-serif text-2xl font-medium transition-colors duration-[600ms] ${
                      isCurrent
                        ? "text-[#FFC861]"
                        : isCompleted
                          ? "text-white"
                          : "text-white/65"
                    }`}
                  >
                    {step.title}
                  </h3>

                  <p
                    className={`mt-1.5 text-sm leading-relaxed transition-colors duration-[600ms] ${
                      isLit ? "text-white/90" : "text-white/60"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>

                {/* Desktop Connector Arrow between steps */}
                {index < PROCESS_STEPS.length - 1 && (
                  <div
                    className="flex h-20 [@media(min-height:780px)]:h-24 mt-6 items-center justify-center"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 64 28"
                      className="h-7 w-16 overflow-visible"
                      fill="none"
                    >
                      <defs>
                        <filter
                          id={`procArrowGlow-${index}`}
                          filterUnits="userSpaceOnUse"
                          x="0"
                          y="0"
                          width="64"
                          height="28"
                        >
                          <feGaussianBlur stdDeviation="2.5" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Dimmed base arrow always visible */}
                      <path
                        d="M 2 14 H 42"
                        stroke="rgba(255,255,255,0.28)"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <polygon
                        points="40,5 60,14 40,23"
                        fill="rgba(255,255,255,0.28)"
                      />

                      {/* Gold Fill (500ms) & Fade (600ms) */}
                      <motion.path
                        d="M 2 14 H 42"
                        stroke="#FFC861"
                        strokeWidth="4"
                        strokeLinecap="round"
                        filter={`url(#procArrowGlow-${index})`}
                        initial={false}
                        animate={
                          arrowLit
                            ? { pathLength: 1, opacity: 1 }
                            : { pathLength: 0, opacity: 0 }
                        }
                        transition={{
                          duration: isFadingOut ? 0.6 : 0.5,
                          ease: "easeOut",
                        }}
                      />
                      <motion.polygon
                        points="40,5 60,14 40,23"
                        fill="#FFC861"
                        filter={`url(#procArrowGlow-${index})`}
                        initial={false}
                        animate={arrowLit ? { opacity: 1 } : { opacity: 0 }}
                        transition={{
                          duration: isFadingOut ? 0.6 : 0.25,
                          delay: arrowLit && !isFadingOut ? 0.25 : 0,
                        }}
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Vertical Timeline (< 1024px) */}
        <div className="mt-8 flex flex-col items-center gap-3 lg:hidden">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;
            const isCurrent =
              !prefersReducedMotion && !isFadingOut && activeStep === index;
            const isCompleted =
              prefersReducedMotion || (!isFadingOut && activeStep > index);
            const isLit = isCurrent || isCompleted;
            const arrowLit =
              prefersReducedMotion || (!isFadingOut && activeStep >= index + 1);

            return (
              <div key={step.number} className="flex flex-col items-center">
                <div
                  style={{
                    transform: isCurrent ? "translateY(-4px)" : "translateY(0px)",
                  }}
                  className={`flex w-full max-w-sm items-center gap-4 rounded-2xl border p-4 transition-all duration-[600ms] ${
                    isCurrent
                      ? "border-[#FFC861] bg-[#142952] shadow-[0_0_24px_rgba(255,200,97,0.35)]"
                      : isCompleted
                        ? "border-[#FFC861]/60 bg-[#102244]/90"
                        : "border-white/20 bg-[#0E1B34]/80"
                  }`}
                >
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-[600ms] ${
                      isLit
                        ? "border-[#FFC861] bg-[#142952] text-[#FFC861]"
                        : "border-white/25 bg-[#0E1B34] text-white/60"
                    }`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC861]">
                      {step.number}
                    </span>
                    <h3
                      className={`font-serif text-xl font-medium transition-colors duration-[600ms] ${
                        isCurrent ? "text-[#FFC861]" : "text-white"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-white/85">
                      {step.description}
                    </p>
                  </div>
                </div>

                {index < PROCESS_STEPS.length - 1 && (
                  <svg
                    viewBox="0 0 28 32"
                    className="my-1 h-8 w-7"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 14 2 V 18"
                      stroke={arrowLit ? "#FFC861" : "rgba(255,255,255,0.28)"}
                      strokeWidth="4"
                      strokeLinecap="round"
                      style={{ transition: "stroke 500ms ease" }}
                    />
                    <polygon
                      points="5,16 14,30 23,16"
                      fill={arrowLit ? "#FFC861" : "rgba(255,255,255,0.28)"}
                      style={{ transition: "fill 500ms ease" }}
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>

        {/* Centred CTA Button */}
        <div className="mt-8 lg:mt-[clamp(24px,4vh,44px)] flex justify-center">
          <a
            href="#enquiry"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FFC861] px-7 py-3.5 text-sm font-semibold text-[#0B1529] shadow-[0_0_24px_rgba(255,200,97,0.3)] transition-colors duration-200 hover:bg-[#FFE2A0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC861]"
          >
            <span>Register Your Property</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
