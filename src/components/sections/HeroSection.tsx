import fs from "node:fs";
import path from "node:path";
import { ArrowRight } from "lucide-react";
import { HeroScene } from "./hero-scene/HeroScene";

export function HeroSection() {
  const hotelImagePath = path.join(
    process.cwd(),
    "public",
    "images",
    "hotel-3d.webp"
  );
  const hasHotelImage = fs.existsSync(hotelImagePath);

  return (
    <section
      aria-label="Starlight Hotels Partnership Hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#07080B] text-[#F7F4EE] flex items-center"
    >
      {/* Clean deep black background with one soft light behind the illustration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#07080B]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,_rgba(212,173,106,0.14)_0%,_rgba(17,19,24,0.45)_48%,_rgba(7,8,11,0)_76%)] blur-2xl lg:h-[580px] lg:w-[580px]"
      />

      {/* Fine flowing gold wave lines across the full hero width, behind all content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 overflow-hidden opacity-75"
      >
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="heroWaveHighlight" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D4AD6A" stopOpacity="0" />
              <stop offset="50%" stopColor="#D4AD6A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#D4AD6A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 165 C 240 125, 480 195, 740 155 C 980 118, 1220 180, 1440 142"
            stroke="rgba(212, 173, 106, 0.16)"
            strokeWidth="1"
          />
          <path
            d="M0 182 C 280 145, 520 205, 780 172 C 1020 140, 1240 194, 1440 160"
            stroke="rgba(212, 173, 106, 0.12)"
            strokeWidth="1"
          />
          <path
            d="M0 198 C 320 165, 560 212, 820 188 C 1060 165, 1260 206, 1440 178"
            stroke="rgba(212, 173, 106, 0.08)"
            strokeWidth="1"
          />
          <path
            d="M0 174 C 260 136, 500 200, 760 164 C 1000 130, 1230 186, 1440 150"
            stroke="url(#heroWaveHighlight)"
            strokeWidth="1.25"
            className="wave-highlight-move"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-24 pb-12 sm:px-8 lg:px-12 lg:pt-24 lg:pb-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Immediate Text */}
          <div className="lg:col-span-5 min-w-0">
            <h1 className="font-serif text-[clamp(2.75rem,7vw,5.75rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#F7F4EE]">
              Your Hotel Deserves{" "}
              <span className="italic text-[#D4AD6A]">
                More Than a Listing.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F7F4EE]/85 sm:text-lg">
              List your hotel online with one partner for distribution and
              bookings.
            </p>

            {/* Buttons: full-width stacked below 640px */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href="#enquiry"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#D4AD6A] px-7 py-3.5 text-sm font-semibold text-[#07080B] shadow-sm transition-colors duration-200 hover:bg-[#E2C285] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AD6A]"
              >
                <span>Become a Partner</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#solutions"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#F7F4EE]/30 bg-[#111318]/60 px-7 py-3.5 text-sm font-semibold text-[#F7F4EE] transition-colors duration-200 hover:bg-[#111318] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AD6A]"
              >
                Explore Solutions
              </a>
            </div>
          </div>

          {/* Right Column (Desktop) / Below Buttons (Mobile): 3D Stage */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <HeroScene hasHotelImage={hasHotelImage} />
          </div>
        </div>
      </div>
    </section>
  );
}
