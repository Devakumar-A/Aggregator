"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Copy } from "lucide-react";

const WHATSAPP_PREFILL_MESSAGE =
  "Hello Starlight Hotels, I would like to know about hotel partnership.";

const INVITATION_STARS = [
  { left: "6%", top: "7%", size: 1.5, dur: 3.8, delay: 0.1 },
  { left: "14%", top: "14%", size: 2, dur: 4.5, delay: 0.7 },
  { left: "22%", top: "5%", size: 1.5, dur: 4.1, delay: 1.4 },
  { left: "31%", top: "11%", size: 2.5, dur: 3.6, delay: 0.4 },
  { left: "40%", top: "6%", size: 1.5, dur: 4.9, delay: 1.9 },
  { left: "52%", top: "8%", size: 2, dur: 4.2, delay: 0.9 },
  { left: "63%", top: "4%", size: 1.5, dur: 3.9, delay: 2.2 },
  { left: "74%", top: "12%", size: 2.5, dur: 4.7, delay: 0.3 },
  { left: "85%", top: "7%", size: 2, dur: 4.0, delay: 1.6 },
  { left: "93%", top: "15%", size: 1.5, dur: 4.6, delay: 0.8 },
  { left: "8%", top: "27%", size: 2, dur: 4.3, delay: 1.1 },
  { left: "19%", top: "33%", size: 1.5, dur: 3.7, delay: 2.0 },
  { left: "29%", top: "24%", size: 2, dur: 4.8, delay: 0.5 },
  { left: "71%", top: "26%", size: 1.5, dur: 4.4, delay: 1.3 },
  { left: "82%", top: "31%", size: 2, dur: 3.8, delay: 2.4 },
  { left: "91%", top: "25%", size: 1.5, dur: 4.5, delay: 0.6 },
  { left: "5%", top: "46%", size: 1.5, dur: 4.2, delay: 1.8 },
  { left: "13%", top: "54%", size: 2, dur: 3.9, delay: 0.2 },
  { left: "87%", top: "48%", size: 2, dur: 4.6, delay: 1.5 },
  { left: "94%", top: "56%", size: 1.5, dur: 4.1, delay: 0.9 },
  { left: "9%", top: "67%", size: 2, dur: 4.7, delay: 2.1 },
  { left: "18%", top: "74%", size: 1.5, dur: 3.8, delay: 0.7 },
  { left: "83%", top: "69%", size: 1.5, dur: 4.3, delay: 1.2 },
  { left: "92%", top: "76%", size: 2, dur: 4.0, delay: 2.5 },
  { left: "7%", top: "85%", size: 1.5, dur: 4.5, delay: 0.4 },
  { left: "16%", top: "91%", size: 2, dur: 3.7, delay: 1.7 },
  { left: "27%", top: "88%", size: 1.5, dur: 4.8, delay: 0.8 },
  { left: "38%", top: "94%", size: 2, dur: 4.2, delay: 2.3 },
  { left: "49%", top: "90%", size: 1.5, dur: 3.9, delay: 1.0 },
  { left: "61%", top: "93%", size: 2, dur: 4.6, delay: 0.5 },
  { left: "73%", top: "89%", size: 1.5, dur: 4.1, delay: 1.9 },
  { left: "84%", top: "92%", size: 2.5, dur: 4.4, delay: 0.3 },
  { left: "93%", top: "87%", size: 1.5, dur: 3.8, delay: 1.4 },
  { left: "11%", top: "39%", size: 1.5, dur: 4.6, delay: 2.6 },
  { left: "89%", top: "38%", size: 1.5, dur: 4.2, delay: 1.1 },
  { left: "35%", top: "19%", size: 1.5, dur: 4.9, delay: 0.6 },
  { left: "65%", top: "18%", size: 1.5, dur: 4.0, delay: 2.0 },
  { left: "25%", top: "63%", size: 1.5, dur: 4.3, delay: 1.3 },
  { left: "76%", top: "61%", size: 1.5, dur: 3.9, delay: 0.7 },
  { left: "47%", top: "16%", size: 2, dur: 4.5, delay: 1.8 },
] as const;

const BEAM_DUST = [
  { left: "44%", top: "78%", size: 2, dur: 4.8, delay: 1.2 },
  { left: "52%", top: "84%", size: 1.5, dur: 5.4, delay: 1.8 },
  { left: "48%", top: "66%", size: 2, dur: 4.4, delay: 1.4 },
  { left: "56%", top: "72%", size: 1.5, dur: 5.1, delay: 2.1 },
  { left: "41%", top: "56%", size: 1.5, dur: 4.9, delay: 1.6 },
  { left: "54%", top: "52%", size: 2, dur: 5.6, delay: 2.4 },
  { left: "46%", top: "42%", size: 1.5, dur: 4.6, delay: 1.9 },
  { left: "51%", top: "34%", size: 1.5, dur: 5.0, delay: 1.3 },
] as const;

export function MobileBlockOverlay() {
  const [copied, setCopied] = useState(false);

  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const whatsappDigits = rawNumber.replace(/\D/g, "");
  const hasWhatsappNumber = whatsappDigits.length >= 8;
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    WHATSAPP_PREFILL_MESSAGE
  )}`;

  const handleCopyLink = async () => {
    const url =
      typeof window !== "undefined"
        ? window.location.href
        : "https://aggregator.starlighthotels.in";
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-block-heading"
      className="mobile-block-overlay hidden fixed inset-0 z-[100] h-[100svh] w-full flex-col overflow-y-auto overflow-x-hidden bg-[#05060A] text-[#F7F4EE]"
      style={{
        paddingTop: "max(20px, env(safe-area-inset-top))",
        paddingBottom: "max(20px, env(safe-area-inset-bottom))",
        paddingLeft: "max(24px, env(safe-area-inset-left))",
        paddingRight: "max(24px, env(safe-area-inset-right))",
      }}
    >
      <style>{`
        @keyframes inv-aurora {
          0%, 100% { transform: translate(-50%, 0) scale(1); opacity: 0.45; }
          50% { transform: translate(-46%, 10px) scale(1.06); opacity: 0.72; }
        }
        @keyframes inv-twinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.9); }
          50% { opacity: 0.95; transform: scale(1.25); }
        }
        @keyframes inv-lamp-on {
          0% { opacity: 0; transform: scale(0.6); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes inv-beam-open {
          0% { opacity: 0; transform: scaleY(0); }
          100% { opacity: 1; transform: scaleY(1); }
        }
        @keyframes inv-beam-breathe {
          0%, 100% { opacity: 0.86; transform: scaleX(0.98); }
          50% { opacity: 1; transform: scaleX(1.03); }
        }
        @keyframes inv-dust-float {
          0% { transform: translateY(0); opacity: 0; }
          25% { opacity: 0.75; }
          80% { opacity: 0.45; }
          100% { transform: translateY(-48px); opacity: 0; }
        }
        @keyframes inv-logo-in {
          0% { opacity: 0; transform: scale(0.9); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes inv-fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes inv-orbit-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes inv-orbit-spin-rev {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes inv-halo-pulse {
          0%, 100% { opacity: 0.5; transform: scale(0.96); }
          50% { opacity: 0.9; transform: scale(1.06); }
        }
        @keyframes inv-shimmer {
          0% { background-position: 130% 50%; }
          100% { background-position: -100% 50%; }
        }
        @keyframes inv-wa-sweep {
          0%, 62% { transform: translateX(-140%) skewX(-18deg); }
          100% { transform: translateX(340%) skewX(-18deg); }
        }
        @keyframes inv-wa-glow {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.03); }
        }
        @media (prefers-reduced-motion: reduce) {
          .inv-anim, .inv-stage-item {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* Background: Deep Navy Glow, Golden Aurora, 40 Twinkling Stars & Static Gold Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_65%_at_50%_28%,_rgba(11,21,41,0.92)_0%,_rgba(5,6,10,1)_75%)]" />

        <div
          className="inv-anim absolute left-1/2 top-[12%] h-[220px] w-[340px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(233,188,108,0.18)_0%,_rgba(212,173,106,0.05)_50%,_transparent_75%)] blur-2xl"
          style={{ animation: "inv-aurora 11s ease-in-out infinite" }}
        />

        {/* 40 tiny twinkling stars (visible 0-0.4s) */}
        <div>
          {INVITATION_STARS.map((s, idx) => (
            <span
              key={idx}
              className="inv-anim absolute rounded-full bg-[#FFE6AC]"
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animation: `inv-twinkle ${s.dur}s ease-in-out ${s.delay}s infinite`,
              }}
            />
          ))}
        </div>

        {/* Thin Static Gold Frame 12px inside the screen */}
        <div className="fixed inset-[12px] rounded-[22px] border border-[#E9BC6C]/28" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[360px] flex-col items-center text-center">
        {/* ONE CENTRED WRAPPER for Lamp, Beam, Logo, Orbit Rings & Laptop */}
        <div className="relative flex h-[clamp(132px,24svh,180px)] w-[clamp(220px,54svh,300px)] flex-col items-center justify-end">
          {/* Lamp + Beam positioning container: left: 50%, translateX(-50%), NEVER animated */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 z-0 h-full w-full"
            style={{ left: "50%", transform: "translateX(-50%)" }}
          >
            {/* 0.4-1.2s: Lamp switches on at top */}
            <div
              className="inv-stage-item absolute left-1/2 top-0 -translate-x-1/2"
              style={{ animation: "inv-lamp-on 0.4s ease-out 0.4s both" }}
            >
              <div className="h-3 w-12 rounded-full bg-[#FFF5D6] opacity-90 blur-[5px]" />
              <div className="absolute left-1/2 top-0.5 h-1.5 w-6 -translate-x-1/2 rounded-full bg-white opacity-95 blur-[1px]" />
            </div>

            {/* 0.4-1.2s: Beam opens downward from top centre, then breathes gently */}
            <div
              className="inv-stage-item h-full w-full origin-top"
              style={{ animation: "inv-beam-open 0.8s ease-out 0.4s both" }}
            >
              <div
                className="inv-anim h-full w-full"
                style={{
                  animation: "inv-beam-breathe 5.5s ease-in-out 2.6s infinite",
                }}
              >
                <div
                  className="h-full w-full blur-xl"
                  style={{
                    clipPath: "polygon(47% 0%, 53% 0%, 96% 100%, 4% 100%)",
                    background:
                      "linear-gradient(to bottom, rgba(255,235,180,0.48) 0%, rgba(233,188,108,0.22) 45%, rgba(233,188,108,0.06) 78%, transparent 100%)",
                  }}
                />
              </div>

              {/* Fine gold dust drifting inside the beam only */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  clipPath: "polygon(47% 0%, 53% 0%, 92% 94%, 8% 94%)",
                }}
              >
                {BEAM_DUST.map((d, idx) => (
                  <span
                    key={idx}
                    className="inv-anim absolute rounded-full bg-[#FFF3CC]"
                    style={{
                      left: d.left,
                      top: d.top,
                      width: `${d.size}px`,
                      height: `${d.size}px`,
                      animation: `inv-dust-float ${d.dur}s ease-in-out ${d.delay}s infinite`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Centrepiece stack inside the beam (pt-[18px] leaves clear room below top lamp) */}
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-between pt-[18px]">
            {/* Logo + Halo (1.2-2.0s) & Orbit Rings (2.0-2.6s) */}
            <div className="relative flex h-[60%] aspect-square items-center justify-center">
              {/* Gold halo blooms 1.2-2.0s */}
              <div
                aria-hidden="true"
                className="inv-stage-item absolute inset-0"
                style={{ animation: "inv-fade-in 0.8s ease-out 1.2s both" }}
              >
                <div
                  className="inv-anim h-full w-full rounded-full bg-[radial-gradient(circle,_rgba(233,188,108,0.44)_0%,_rgba(212,173,106,0.1)_55%,_transparent_75%)] blur-md"
                  style={{ animation: "inv-halo-pulse 3.6s ease-in-out 2.0s infinite" }}
                />
              </div>

              {/* Orbit rings fade in 2.0-2.6s */}
              <div
                aria-hidden="true"
                className="inv-stage-item pointer-events-none absolute inset-0"
                style={{ animation: "inv-fade-in 0.6s ease-out 2.0s both" }}
              >
                <div
                  className="absolute inset-0"
                  style={{ transform: "rotateX(68deg) rotateZ(-18deg)" }}
                >
                  <div
                    className="inv-anim h-full w-full rounded-full border border-[#E9BC6C]/55"
                    style={{ animation: "inv-orbit-spin 16s linear infinite" }}
                  >
                    <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FFE6AC] shadow-[0_0_8px_#FFE6AC]" />
                  </div>
                </div>

                <div
                  className="absolute inset-1.5"
                  style={{ transform: "rotateX(68deg) rotateZ(22deg)" }}
                >
                  <div
                    className="inv-anim h-full w-full rounded-full border border-dashed border-[#D4AD6A]/45"
                    style={{ animation: "inv-orbit-spin-rev 22s linear infinite" }}
                  />
                </div>
              </div>

              {/* Logo fades in 1.2-2.0s (opacity 0 -> 1, scale 0.9 -> 1) */}
              <div
                className="inv-stage-item relative z-10 flex h-[56%] w-[56%] items-center justify-center"
                style={{ animation: "inv-logo-in 0.8s ease-out 1.2s both" }}
              >
                <Image
                  src="/starlight-logo.webp"
                  alt="Starlight Hotels"
                  width={72}
                  height={72}
                  className="h-full w-full object-contain drop-shadow-[0_-3px_12px_rgba(255,245,214,0.55)]"
                />
              </div>
            </div>

            {/* Soft ellipse of light beneath logo (1.2-2.0s) */}
            <div
              aria-hidden="true"
              className="inv-stage-item pointer-events-none -my-1.5 h-3 w-20 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(255,230,172,0.45)_0%,_rgba(233,188,108,0.12)_55%,_transparent_80%)] blur-[3px]"
              style={{ animation: "inv-fade-in 0.8s ease-out 1.2s both" }}
            />

            {/* Small Gold Laptop on Lit Platform (2.0-2.6s) */}
            <div
              className="inv-stage-item flex h-[28%] w-full items-center justify-center"
              style={{ animation: "inv-fade-in 0.6s ease-out 2.0s both" }}
            >
              <svg
                viewBox="0 0 120 44"
                className="h-full w-auto shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <ellipse
                  cx="60"
                  cy="37"
                  rx="42"
                  ry="5"
                  fill="rgba(233,188,108,0.22)"
                  stroke="#E9BC6C"
                  strokeOpacity="0.65"
                  strokeWidth="1.2"
                />
                <rect
                  x="40"
                  y="10"
                  width="40"
                  height="22"
                  rx="2.5"
                  fill="#0B1529"
                  stroke="#E9BC6C"
                  strokeWidth="1.5"
                />
                <rect
                  x="43.5"
                  y="13.5"
                  width="33"
                  height="15"
                  rx="1"
                  fill="rgba(233,188,108,0.24)"
                />
                <path d="M34 33.5 H86 L82 36.5 H38 Z" fill="#E9BC6C" />
              </svg>
            </div>
          </div>
        </div>

        {/* Widely spaced gold brand label — visible immediately */}
        <p className="relative z-10 mt-[clamp(10px,2.2svh,18px)] text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E9BC6C]">
          STARLIGHT HOTELS
        </p>

        {/* Heading (Cormorant) — visible and usable from the start */}
        <h2
          id="mobile-block-heading"
          className="relative z-10 mt-2.5 font-serif text-[clamp(2rem,8.2vw,2.65rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#F7F4EE]"
        >
          <span className="block">A Grander View</span>
          <span
            className="inv-anim block italic bg-[linear-gradient(110deg,#C9A04A_0%,#E9BC6C_35%,#FFF4D2_50%,#E9BC6C_65%,#C9A04A_100%)] bg-[length:220%_100%] bg-clip-text text-transparent"
            style={{ animation: "inv-shimmer 5.5s linear infinite" }}
          >
            Awaits on Desktop.
          </span>
        </h2>

        {/* Subtext — visible immediately */}
        <p className="relative z-10 mt-2.5 text-sm leading-relaxed text-[#F7F4EE]/82">
          Our mobile experience is coming soon.
        </p>

        {/* Buttons — visible and usable immediately; 48px tap targets */}
        <div className="relative z-10 mt-[clamp(18px,3.2svh,28px)] flex w-full flex-col gap-3">
          {hasWhatsappNumber && (
            <div className="relative w-full">
              <span
                aria-hidden="true"
                className="inv-anim pointer-events-none absolute -inset-0.5 rounded-full bg-[#25D366]/35 blur-md"
                style={{ animation: "inv-wa-glow 3.4s ease-in-out infinite" }}
              />
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex min-h-[48px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(37,211,102,0.34)] transition-colors hover:bg-[#22C35E]"
              >
                <span
                  aria-hidden="true"
                  className="inv-anim pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                  style={{ animation: "inv-wa-sweep 4s ease-in-out infinite" }}
                />
                <svg
                  viewBox="0 0 32 32"
                  className="relative z-10 h-5 w-5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.47 1.73 6.41L3.1 28.8l6.56-1.72a12.74 12.74 0 0 0 6.35 1.69h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05a12.72 12.72 0 0 0-9.06-3.72Zm7.46 18.2c-.31.88-1.82 1.68-2.53 1.78-.65.1-1.48.14-2.39-.15-.55-.18-1.26-.41-2.16-.8-3.8-1.64-6.28-5.47-6.47-5.72-.19-.25-1.54-2.05-1.54-3.91 0-1.86.97-2.77 1.32-3.15.35-.38.76-.48 1.01-.48.25 0 .51.01.73.02.23.01.55-.09.86.66.31.76 1.08 2.63 1.17 2.82.1.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.98 1.62 2.11 2.62 1.45 1.29 2.67 1.69 3.05 1.88.38.19.6.16.82-.1.22-.25.95-1.11 1.2-1.49.25-.38.51-.31.85-.19.35.13 2.21 1.04 2.59 1.23.38.19.63.29.72.44.1.16.1.92-.21 1.8Z" />
                </svg>
                <span className="relative z-10">Chat with us on WhatsApp</span>
              </a>
            </div>
          )}

          <button
            type="button"
            onClick={handleCopyLink}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#E9BC6C]/50 bg-white/[0.05] px-6 py-3 text-sm font-semibold text-[#F7F4EE] backdrop-blur-md transition-colors hover:border-[#E9BC6C] hover:bg-white/[0.1]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#E9BC6C]" aria-hidden="true" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#E9BC6C]" aria-hidden="true" />
                <span>Copy Link for Desktop</span>
              </>
            )}
          </button>
        </div>

        {/* Small footer line */}
        <p className="relative z-10 mt-[clamp(14px,2.5svh,22px)] text-xs tracking-wide text-[#F7F4EE]/78">
          For hotel partners across India
        </p>
      </div>
    </div>
  );
}
