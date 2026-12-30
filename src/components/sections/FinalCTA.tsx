"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Check, MessageCircle } from "lucide-react";

const WHATSAPP_PREFILL_MESSAGE =
  "Hello Starlight Hotels, I would like to know about hotel partnership.";

const TRUST_POINTS = [
  "Pay at Hotel",
  "Commission on Starlight bookings only",
  "Monthly report",
] as const;

const PARTICLES = [
  { left: "4%", bottom: "6%", size: 2.5, duration: 11, delay: 0 },
  { left: "8%", bottom: "18%", size: 2, duration: 13, delay: 1.5 },
  { left: "12%", bottom: "10%", size: 3, duration: 10, delay: 3.1 },
  { left: "16%", bottom: "26%", size: 2, duration: 14, delay: 0.8 },
  { left: "21%", bottom: "8%", size: 2.5, duration: 12, delay: 4.2 },
  { left: "25%", bottom: "22%", size: 3, duration: 11.5, delay: 2.3 },
  { left: "29%", bottom: "14%", size: 2, duration: 13.5, delay: 5.1 },
  { left: "34%", bottom: "5%", size: 2.5, duration: 10.5, delay: 1.9 },
  { left: "38%", bottom: "28%", size: 2, duration: 12.5, delay: 3.7 },
  { left: "42%", bottom: "11%", size: 3, duration: 11, delay: 0.4 },
  { left: "46%", bottom: "19%", size: 2, duration: 14, delay: 2.8 },
  { left: "50%", bottom: "7%", size: 2.5, duration: 10.8, delay: 4.6 },
  { left: "54%", bottom: "24%", size: 3, duration: 12.2, delay: 1.2 },
  { left: "58%", bottom: "13%", size: 2, duration: 13.2, delay: 3.4 },
  { left: "62%", bottom: "9%", size: 2.5, duration: 11.4, delay: 5.6 },
  { left: "66%", bottom: "21%", size: 2, duration: 12.8, delay: 0.6 },
  { left: "70%", bottom: "6%", size: 3, duration: 10.4, delay: 2.5 },
  { left: "74%", bottom: "17%", size: 2, duration: 13.8, delay: 4.1 },
  { left: "78%", bottom: "12%", size: 2.5, duration: 11.6, delay: 1.7 },
  { left: "82%", bottom: "25%", size: 2, duration: 12.6, delay: 3.9 },
  { left: "86%", bottom: "8%", size: 3, duration: 10.9, delay: 0.9 },
  { left: "89%", bottom: "19%", size: 2, duration: 13.4, delay: 2.9 },
  { left: "92%", bottom: "14%", size: 2.5, duration: 11.8, delay: 4.9 },
  { left: "95%", bottom: "7%", size: 2, duration: 12.4, delay: 1.4 },
  { left: "97%", bottom: "23%", size: 2.5, duration: 13.6, delay: 3.2 },
] as const;

function DiamondOrnament() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex w-full max-w-[180px] items-center justify-center gap-3"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E9BC6C]/65" />
      <span className="h-2 w-2 rotate-45 border border-[#FFE2A0] bg-[#E9BC6C]/35" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E9BC6C]/65" />
    </div>
  );
}

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const whatsappDigits = rawNumber.replace(/\D/g, "");
  const hasWhatsappNumber = whatsappDigits.length >= 8;
  const whatsappHref = hasWhatsappNumber
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        WHATSAPP_PREFILL_MESSAGE
      )}`
    : "#enquiry";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEntered(true);
        }
      },
      { threshold: 0.15 }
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

  const isAnimating = !reducedMotion && isInView && !isTabHidden;
  const playState = isAnimating ? "running" : "paused";

  return (
    <section
      ref={sectionRef}
      aria-labelledby="final-cta-heading"
      className="relative z-20 flex w-full items-center justify-center overflow-hidden bg-[#0A0A0A] pt-24 pb-4 sm:pt-28 sm:pb-4 lg:min-h-[82svh] text-white"
    >
      <style>{`
        @keyframes final-cta-orbit {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes final-cta-shimmer {
          0% { background-position: 120% 50%; }
          100% { background-position: -100% 50%; }
        }
        @keyframes final-cta-particle {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          18% {
            opacity: 0.65;
          }
          82% {
            opacity: 0.4;
          }
          100% {
            transform: translateY(-160px);
            opacity: 0;
          }
        }
        @keyframes final-cta-sweep {
          0%, 62% {
            transform: translateX(-140%) skewX(-16deg);
          }
          100% {
            transform: translateX(340%) skewX(-16deg);
          }
        }
        @keyframes final-cta-breathe {
          0%, 100% {
            opacity: 0.45;
            transform: scale(1);
          }
          50% {
            opacity: 0.85;
            transform: scale(1.04);
          }
        }
      `}</style>

      {/* Top Curved Edge joining Section 12 (#FBF8F2) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 sm:h-12 w-full overflow-hidden"
      >
        <svg
          viewBox="0 0 1672 48"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <path d="M0 0 L1672 0 L1672 8 Q 836 48 0 8 Z" fill="#FBF8F2" />
          <path d="M0 8 Q 836 48 1672 8" stroke="#C9A04A" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Background Photo with slow single zoom-out */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-[3400ms] ease-out motion-reduce:transition-none"
        style={{
          transform:
            reducedMotion || hasEntered ? "scale(1)" : "scale(1.08)",
        }}
      >
        <Image
          src="/section2.webp"
          alt=""
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Navy Overlay (lets photo show around the panel while preserving contrast) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#081224]/56"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(8,18,36,0.32)_0%,_rgba(7,16,33,0.78)_80%)]"
      />

      {/* Warm Gold Horizon Glow (fades out before join) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-[radial-gradient(ellipse_75%_55%_at_50%_92%,_rgba(233,188,108,0.28)_0%,_rgba(201,160,74,0.1)_42%,_transparent_72%)]"
        style={{
          maskImage: "linear-gradient(to bottom, black 50%, transparent 94%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 50%, transparent 94%)",
        }}
      />

      {/* 25 Subtle Golden Particles Drifting Upward (fade out before join) */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 58%, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 58%, transparent 95%)",
          }}
        >
          {PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-[#FFE2A0]"
              style={{
                left: p.left,
                bottom: p.bottom,
                width: `${p.size}px`,
                height: `${p.size}px`,
                boxShadow: "0 0 8px rgba(233,188,108,0.75)",
                animationName: "final-cta-particle",
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
                animationTimingFunction: "linear",
                animationIterationCount: "infinite",
                animationPlayState: playState,
              }}
            />
          ))}
        </div>
      )}

      {/* Smooth Eased Blend Over Bottom 35% into #0A0A0A (behind glass panel) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[12] h-[38%]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0) 0%, rgba(10,10,10,0.06) 22%, rgba(10,10,10,0.22) 45%, rgba(10,10,10,0.52) 66%, rgba(10,10,10,0.82) 84%, rgba(10,10,10,0.96) 94%, #0A0A0A 100%)",
        }}
      />

      {/* Glass Panel Wrapper */}
      <div className="relative z-20 mx-auto w-full max-w-[1040px] px-4 sm:px-8">
        <div className="relative">
          {/* Outer Glow from the Rotating Conic Border */}
          {!reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[2px] overflow-hidden rounded-[30px] opacity-60 blur-[12px]"
            >
              <div
                className="absolute left-1/2 top-1/2 aspect-square w-[max(240%,1300px)]"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, rgba(233,188,108,0.2) 22deg, #FFE2A0 52deg, #FFF7DF 60deg, transparent 68deg, transparent 180deg, rgba(233,188,108,0.12) 208deg, rgba(255,226,160,0.5) 236deg, transparent 245deg, transparent 360deg)",
                  animationName: "final-cta-orbit",
                  animationDuration: "5s",
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                  animationPlayState: playState,
                }}
              />
            </div>
          )}

          {/* 2px Masked Border Container (Faint static gold border + Rotating conic-gradient) */}
          <div className="relative overflow-hidden rounded-[28px] bg-[#E9BC6C]/28 p-[2px] shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
            {!reducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[max(240%,1300px)]"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, rgba(233,188,108,0.22) 20deg, #FFE2A0 52deg, #FFF7DF 60deg, transparent 66deg, transparent 180deg, rgba(233,188,108,0.12) 208deg, rgba(255,226,160,0.55) 236deg, transparent 244deg, transparent 360deg)",
                  animationName: "final-cta-orbit",
                  animationDuration: "5s",
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                  animationPlayState: playState,
                }}
              />
            )}

            {/* Inner Dark Glass Panel (Content never rotates) */}
            <div className="relative rounded-[26px] bg-[#0B1529]/76 px-6 py-12 text-center shadow-[inset_0_0_52px_rgba(233,188,108,0.14)] backdrop-blur-md sm:px-12 sm:py-16">
              {/* Ornament + Badge + Ornament */}
              <div
                className="flex flex-col items-center gap-3 transition-all duration-500 ease-out motion-reduce:transition-none"
                style={{
                  opacity: reducedMotion || hasEntered ? 1 : 0,
                  transform:
                    reducedMotion || hasEntered
                      ? "translateY(0)"
                      : "translateY(14px)",
                }}
              >
                <DiamondOrnament />
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E9BC6C]/45 bg-[#E9BC6C]/12 px-4 py-1">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rotate-45 bg-[#E9BC6C]"
                  />
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F7E0AC]">
                    BECOME A PARTNER
                  </span>
                </div>
                <DiamondOrnament />
              </div>

              {/* Heading */}
              <h2
                id="final-cta-heading"
                className="mt-6 font-serif text-[clamp(2.35rem,4.9vw,4.2rem)] font-medium leading-[1.06] tracking-[-0.02em] text-white transition-all duration-500 delay-100 ease-out motion-reduce:transition-none"
                style={{
                  opacity: reducedMotion || hasEntered ? 1 : 0,
                  transform:
                    reducedMotion || hasEntered
                      ? "translateY(0)"
                      : "translateY(18px)",
                }}
              >
                <span className="block">Your Property Has More Potential.</span>
                <span
                  className={`mt-1 block italic ${
                    reducedMotion
                      ? "text-[#E9BC6C]"
                      : "bg-[linear-gradient(110deg,#D4A84F_0%,#E9BC6C_35%,#FFF4D2_50%,#E9BC6C_65%,#D4A84F_100%)] bg-[length:220%_100%] bg-clip-text text-transparent"
                  }`}
                  style={
                    reducedMotion
                      ? undefined
                      : {
                          animationName: "final-cta-shimmer",
                          animationDuration: "6s",
                          animationTimingFunction: "linear",
                          animationIterationCount: "infinite",
                          animationPlayState: playState,
                        }
                  }
                >
                  Let&apos;s Unlock It Together.
                </span>
              </h2>

              {/* Subtext */}
              <p
                className="mx-auto mt-4 max-w-xl text-base sm:text-lg text-[#F7F4EE]/92 transition-all duration-500 delay-200 ease-out motion-reduce:transition-none"
                style={{
                  opacity: reducedMotion || hasEntered ? 1 : 0,
                  transform:
                    reducedMotion || hasEntered
                      ? "translateY(0)"
                      : "translateY(16px)",
                }}
              >
                Take your hotel online with Starlight.
              </p>

              {/* Buttons */}
              <div
                className="mt-8 flex flex-col items-center justify-center gap-3.5 transition-all duration-500 delay-300 ease-out motion-reduce:transition-none sm:flex-row sm:gap-4"
                style={{
                  opacity: reducedMotion || hasEntered ? 1 : 0,
                  transform:
                    reducedMotion || hasEntered
                      ? "translateY(0)"
                      : "translateY(16px)",
                }}
              >
                {/* Primary Button with breathing glow & 4s light sweep */}
                <div className="relative w-full sm:w-auto">
                  {!reducedMotion && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1 rounded-full bg-[#E9BC6C]/35 blur-md"
                      style={{
                        animationName: "final-cta-breathe",
                        animationDuration: "3.2s",
                        animationTimingFunction: "ease-in-out",
                        animationIterationCount: "infinite",
                        animationPlayState: playState,
                      }}
                    />
                  )}
                  <a
                    href="#enquiry"
                    className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#F0CB7D] via-[#E9BC6C] to-[#D4A84F] px-7 py-4 text-sm sm:text-base font-semibold text-[#101C35] shadow-[0_12px_32px_rgba(233,188,108,0.34)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFE2A0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1529] motion-reduce:hover:translate-y-0"
                  >
                    {!reducedMotion && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                        style={{
                          animationName: "final-cta-sweep",
                          animationDuration: "4s",
                          animationTimingFunction: "ease-in-out",
                          animationIterationCount: "infinite",
                          animationPlayState: playState,
                        }}
                      />
                    )}
                    <span className="relative z-10">
                      Become a Starlight Partner
                    </span>
                    <ArrowRight
                      className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                {/* Secondary Button */}
                <a
                  href={whatsappHref}
                  target={hasWhatsappNumber ? "_blank" : undefined}
                  rel={hasWhatsappNumber ? "noopener noreferrer" : undefined}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-white/65 bg-white/6 px-7 py-4 text-sm sm:text-base font-semibold text-white transition-colors duration-300 hover:border-[#E9BC6C] hover:bg-white/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9BC6C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1529]"
                >
                  <MessageCircle
                    className="h-4 w-4 text-[#E9BC6C]"
                    aria-hidden="true"
                  />
                  <span>Contact Our Team</span>
                </a>
              </div>

              {/* Three Ticks as Small Glass Pills */}
              <ul
                className="mt-8 flex flex-col items-center justify-center gap-2.5 text-sm text-[#F7F4EE]/95 transition-all duration-500 delay-400 ease-out motion-reduce:transition-none sm:flex-row sm:flex-wrap sm:gap-3"
                style={{
                  opacity: reducedMotion || hasEntered ? 1 : 0,
                  transform:
                    reducedMotion || hasEntered
                      ? "translateY(0)"
                      : "translateY(12px)",
                }}
              >
                {TRUST_POINTS.map((point) => (
                  <li
                    key={point}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E9BC6C]/32 bg-white/8 px-3.5 py-1.5 backdrop-blur-sm"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-[#E9BC6C]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
