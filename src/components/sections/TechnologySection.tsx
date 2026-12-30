"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import {
  BedDouble,
  Briefcase,
  Building2,
  Check,
  Clock,
  Globe,
  Moon,
  Pencil,
} from "lucide-react";

interface TechCardProps {
  index: number;
  title: string;
  description: string;
  note?: string;
  children: React.ReactNode;
  prefersReducedMotion: boolean | null;
}

function ServiceCard({
  index,
  title,
  description,
  note,
  children,
  prefersReducedMotion,
}: TechCardProps) {
  return (
    <motion.article
      tabIndex={0}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col justify-between rounded-[20px] border border-[#0B1529]/12 bg-white p-5 sm:p-6 shadow-[0_14px_38px_rgba(11,21,41,0.06)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#E9BC6C] focus-visible:-translate-y-1.5 focus-visible:border-[#E9BC6C] outline-none"
    >
      {/* Large, simple picture on top */}
      <div className="flex h-[156px] w-full items-center justify-center rounded-2xl border border-[#0B1529]/8 bg-[#FBF6EF]/75 p-4">
        {children}
      </div>

      {/* Title & one short line */}
      <div className="mt-4">
        <h3 className="font-serif text-2xl font-medium leading-tight text-[#0B1529]">
          {title}
        </h3>
        <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-[#0B1529]/75">
          {description}
        </p>
        {note && (
          <p className="mt-2 text-xs font-medium text-[#8A6220]">{note}</p>
        )}
      </div>
    </motion.article>
  );
}

export function TechnologySection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="technology"
      aria-labelledby="technology-heading"
      className="relative z-20 w-full scroll-mt-[82px] overflow-hidden bg-[#FBF6EF] pt-[clamp(96px,10vh,114px)] pb-14 sm:pb-16 text-[#0B1529]"
    >
      {/* Top Curved Edge joining Section 4 (#04122B) to Section 5 (#FBF6EF) */}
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
          <path d="M0 0 L1672 0 L1672 8 Q 836 48 0 8 Z" fill="#04122B" />
          <path d="M0 8 Q 836 48 1672 8" stroke="#E9BC6C" strokeWidth="1.75" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centred Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E9BC6C]/60 bg-[#E9BC6C]/20 px-4 py-1">
            <span
              aria-hidden="true"
              className="h-2 w-2 rotate-45 bg-[#8A6220]"
            />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A6220]">
              OUR TECHNOLOGY
            </span>
          </div>

          <h2
            id="technology-heading"
            className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#0B1529]"
          >
            <span className="block">Everything Your Hotel Needs.</span>
            <span className="block italic text-[#8A6220]">
              All in One Place.
            </span>
          </h2>
        </div>

        {/* Top Row: 3 Cards on Desktop, 2 on Tablet, 1 on Mobile */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Online Booking */}
          <ServiceCard
            index={0}
            title="Online Booking"
            description="Guests book by the night or by the hour."
            prefersReducedMotion={prefersReducedMotion}
          >
            <div className="flex w-full items-center justify-center gap-3">
              <div className="flex flex-1 flex-col items-center gap-2 rounded-xl border border-[#E9BC6C] bg-[#0B1529] px-3 py-3 text-white shadow-sm">
                <Moon className="h-5 w-5 text-[#E9BC6C]" aria-hidden="true" />
                <span className="text-sm font-semibold">Nightly</span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-400">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Booked</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col items-center gap-2 rounded-xl border border-[#0B1529]/15 bg-white px-3 py-3 text-[#0B1529] shadow-sm">
                <Clock className="h-5 w-5 text-[#8A6220]" aria-hidden="true" />
                <span className="text-sm font-semibold">Hourly</span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Booked</span>
                </span>
              </div>
            </div>
          </ServiceCard>

          {/* Card 2: Website and Mobile App */}
          <ServiceCard
            index={1}
            title="Website and Mobile App"
            description="Travellers find your hotel on any screen."
            prefersReducedMotion={prefersReducedMotion}
          >
            <Image
              src="/starlight-website-mobile-mockup.webp"
              alt="Starlight website and mobile app"
              width={1752}
              height={897}
              sizes="(min-width: 1024px) 28vw, (min-width: 640px) 42vw, 85vw"
              className="max-h-full w-auto max-w-full object-contain drop-shadow-[0_10px_20px_rgba(11,21,41,0.18)]"
            />
          </ServiceCard>

          {/* Card 3: Rooms and Rates */}
          <ServiceCard
            index={2}
            title="Rooms and Rates"
            description="Update availability and prices in one place."
            prefersReducedMotion={prefersReducedMotion}
          >
            <div className="flex w-full flex-col gap-2">
              {[
                { status: "Open", open: true },
                { status: "Full", open: false },
                { status: "Open", open: true },
              ].map((row, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg border border-[#0B1529]/12 bg-white px-3 py-1.5 shadow-xs"
                >
                  <span className="flex items-center gap-2 text-sm font-medium text-[#0B1529]">
                    <BedDouble
                      className="h-4 w-4 text-[#8A6220]"
                      aria-hidden="true"
                    />
                    <span
                      className={
                        row.open ? "text-[#0B1529]" : "text-[#0B1529]/60"
                      }
                    >
                      {row.status}
                    </span>
                  </span>
                  <Pencil
                    className="h-4 w-4 text-[#8A6220]"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </ServiceCard>
        </div>

        {/* Bottom Row: 2 Wider Cards Centred on Desktop */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-[1060px] lg:grid-cols-2">
          {/* Card 4: Channel Manager */}
          <ServiceCard
            index={3}
            title="Channel Manager"
            description="Manage your booking channels together."
            note="Automatic sync only where integrations are supported."
            prefersReducedMotion={prefersReducedMotion}
          >
            <div className="flex w-full items-center justify-between gap-2">
              {/* Hotel Icon */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#0B1529]/15 bg-white shadow-xs">
                <Building2
                  className="h-6 w-6 text-[#0B1529]"
                  aria-hidden="true"
                />
              </div>

              {/* Arrow */}
              <svg
                viewBox="0 0 36 20"
                className="h-5 w-9 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 2 10 H 26"
                  stroke="#E9BC6C"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <polygon points="24,4 34,10 24,16" fill="#E9BC6C" />
              </svg>

              {/* Starlight Diamond */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#E9BC6C] bg-[#0B1529] shadow-sm">
                <span
                  aria-hidden="true"
                  className="h-5 w-5 rotate-45 bg-[#E9BC6C]"
                />
              </div>

              {/* Arrow */}
              <svg
                viewBox="0 0 36 20"
                className="h-5 w-9 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 2 10 H 26"
                  stroke="#E9BC6C"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <polygon points="24,4 34,10 24,16" fill="#E9BC6C" />
              </svg>

              {/* Three Plain Channel Icons */}
              <div className="flex flex-col gap-1.5">
                {[Globe, BedDouble, Briefcase].map((ChannelIcon, idx) => (
                  <div
                    key={idx}
                    className="flex h-8 w-10 items-center justify-center rounded-lg border border-[#0B1529]/15 bg-white shadow-xs"
                  >
                    <ChannelIcon
                      className="h-4 w-4 text-[#0B1529]"
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </div>
          </ServiceCard>

          {/* Card 5: Reservations and Reports */}
          <ServiceCard
            index={4}
            title="Reservations and Reports"
            description="See every booking and its status."
            prefersReducedMotion={prefersReducedMotion}
          >
            <div className="flex w-full items-center justify-between gap-4">
              {/* Three Status Rows */}
              <div className="flex flex-1 flex-col gap-2">
                {["Confirmed", "Checked in", "Checked out"].map((status) => (
                  <div
                    key={status}
                    className="flex items-center gap-2 rounded-lg border border-[#0B1529]/12 bg-white px-3 py-1.5 text-sm font-medium text-[#0B1529] shadow-xs"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-[#E9BC6C]"
                    />
                    <span>{status}</span>
                  </div>
                ))}
              </div>

              {/* Small Bar Chart (no numbers) */}
              <div className="flex h-[108px] w-28 shrink-0 items-end justify-center rounded-xl border border-[#0B1529]/12 bg-[#0B1529] p-3 shadow-sm">
                <svg
                  viewBox="0 0 88 64"
                  className="h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <line
                    x1="4"
                    y1="58"
                    x2="84"
                    y2="58"
                    stroke="rgba(255,255,255,0.25)"
                    strokeWidth="1.5"
                  />
                  <rect x="10" y="32" width="12" height="26" rx="2" fill="#E9BC6C" fillOpacity="0.5" />
                  <rect x="28" y="20" width="12" height="38" rx="2" fill="#E9BC6C" fillOpacity="0.75" />
                  <rect x="46" y="26" width="12" height="32" rx="2" fill="#E9BC6C" fillOpacity="0.6" />
                  <rect x="64" y="10" width="12" height="48" rx="2" fill="#E9BC6C" />
                </svg>
              </div>
            </div>
          </ServiceCard>
        </div>
      </div>
    </section>
  );
}
