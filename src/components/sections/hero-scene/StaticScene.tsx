import Image from "next/image";
import {
  BedDouble,
  CalendarCheck,
  ChartColumn,
  Laptop,
  Layers,
  MousePointerClick,
  Smartphone,
} from "lucide-react";
import { HERO_CARDS, type HeroCardIconName } from "./cards";
import { OrbitRings } from "./OrbitRings";
import { TechCard } from "./TechCard";

const ICON_MAP: Record<HeroCardIconName, typeof Layers> = {
  Layers,
  Smartphone,
  CalendarCheck,
  ChartColumn,
  MousePointerClick,
  BedDouble,
  Laptop,
};

interface StaticSceneProps {
  hasHotelImage?: boolean;
}

function StaticHotelGraphic() {
  return (
    <svg
      viewBox="0 0 260 220"
      className="h-full w-full drop-shadow-[0_18px_32px_rgba(0,0,0,0.65)]"
      fill="none"
      aria-hidden="true"
    >
      {/* Platform with glowing gold rim */}
      <ellipse
        cx="130"
        cy="182"
        rx="108"
        ry="24"
        fill="#111318"
        stroke="#D4AD6A"
        strokeWidth="1.5"
        strokeOpacity="0.7"
      />
      <ellipse
        cx="130"
        cy="182"
        rx="92"
        ry="18"
        fill="#07080B"
        stroke="#D4AD6A"
        strokeWidth="0.75"
        strokeOpacity="0.3"
      />

      {/* Building Left/Front Corner Face */}
      <polygon points="58,64 130,86 130,174 58,152" fill="#181B22" stroke="#D4AD6A" strokeOpacity="0.25" strokeWidth="1" />
      {/* Building Right Corner Face */}
      <polygon points="130,86 202,64 202,152 130,174" fill="#0F1117" stroke="#D4AD6A" strokeOpacity="0.2" strokeWidth="1" />
      {/* Roof Cornice */}
      <polygon points="54,62 130,40 206,62 130,84" fill="#20242E" stroke="#D4AD6A" strokeOpacity="0.45" strokeWidth="1" />

      {/* Roof HOTEL Sign */}
      <rect x="104" y="42" width="52" height="16" rx="2" fill="#111318" stroke="#D4AD6A" strokeWidth="1" />
      <text
        x="130"
        y="53"
        textAnchor="middle"
        fill="#D4AD6A"
        fontSize="8.5"
        fontWeight="700"
        letterSpacing="2"
      >
        HOTEL
      </text>

      {/* Warm Lit Windows (Front-Left) */}
      {[92, 114, 136].map((y, row) =>
        [68, 88, 108].map((x, col) => (
          <rect
            key={`l-${row}-${col}`}
            x={x}
            y={y + col * 5}
            width="12"
            height="10"
            rx="1"
            fill="#D4AD6A"
            fillOpacity={0.82 - row * 0.08}
          />
        ))
      )}

      {/* Warm Lit Windows (Front-Right) */}
      {[92, 114, 136].map((y, row) =>
        [142, 162, 182].map((x, col) => (
          <rect
            key={`r-${row}-${col}`}
            x={x}
            y={y + (2 - col) * 5}
            width="12"
            height="10"
            rx="1"
            fill="#D4AD6A"
            fillOpacity={0.62 - row * 0.06}
          />
        ))
      )}

      {/* Glass Entrance */}
      <polygon points="116,154 130,159 130,174 116,169" fill="#D4AD6A" fillOpacity="0.4" />
      <polygon points="130,159 144,154 144,169 130,174" fill="#D4AD6A" fillOpacity="0.28" />

      {/* Stylized Palm Trees */}
      <path d="M46 164 Q49 148 45 136" stroke="#8C7348" strokeWidth="2" strokeLinecap="round" />
      <path d="M45 136 Q35 132 31 139 M45 136 Q42 126 51 125 M45 136 Q55 133 57 141" stroke="#D4AD6A" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />

      <path d="M214 164 Q211 148 215 136" stroke="#8C7348" strokeWidth="2" strokeLinecap="round" />
      <path d="M215 136 Q205 132 203 140 M215 136 Q216 125 224 127 M215 136 Q225 134 228 142" stroke="#D4AD6A" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function StaticScene({ hasHotelImage = false }: StaticSceneProps) {
  return (
    <div
      role="img"
      aria-label="Starlight Hotels 3D property connected to Website, Mobile App, Booking Engine, Inventory Management, Channel Manager, Reservation Management, and Reporting & Analytics"
      className="w-full"
    >
      {/* Below 640px: Hotel on top + tidy two-column grid of the 7 labels */}
      <div className="sm:hidden flex flex-col items-center gap-5">
        <div className="relative flex w-full max-w-[260px] items-center justify-center">
          {hasHotelImage ? (
            <Image
              src="/images/hotel-3d.webp"
              alt="Starlight boutique hotel architectural model"
              width={260}
              height={220}
              className="h-auto w-full object-contain"
            />
          ) : (
            <StaticHotelGraphic />
          )}
        </div>

        <ul className="grid w-full grid-cols-2 gap-2.5">
          {HERO_CARDS.map((card, index) => {
            const Icon = ICON_MAP[card.icon];
            const isLastOdd =
              HERO_CARDS.length % 2 === 1 && index === HERO_CARDS.length - 1;
            return (
              <li
                key={card.id}
                className={`flex items-center gap-2 rounded-xl border border-[#D4AD6A]/30 bg-[#111318]/90 px-3 py-2.5 backdrop-blur-md ${
                  isLastOdd ? "col-span-2 justify-center" : ""
                }`}
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-[#D4AD6A]"
                  aria-hidden="true"
                />
                <span className="text-xs font-medium leading-tight text-[#F7F4EE]">
                  {card.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      {/* >= 640px: Scaled 74:61 stage */}
      <div className="hidden sm:block relative mx-auto w-full max-w-[740px] aspect-[74/61]">
        <OrbitRings activeIndex={-1} animate={false} paused />

        {/* Platform + Floor Reflection */}
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: "49%", top: "72%", width: "54%", height: "22%" }}
          aria-hidden="true"
        >
          <div className="h-full w-full rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(212,173,106,0.22)_0%,_rgba(17,19,24,0.6)_55%,_transparent_75%)] blur-md" />
        </div>

        {/* Centre Hotel */}
        <div
          className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
          style={{ left: "49%", top: "54%", width: "46%" }}
        >
          {hasHotelImage ? (
            <Image
              src="/images/hotel-3d.webp"
              alt="Starlight boutique hotel architectural model"
              width={360}
              height={300}
              className="h-auto w-full object-contain"
            />
          ) : (
            <StaticHotelGraphic />
          )}
        </div>

        {/* 7 Static Tech Cards */}
        {HERO_CARDS.map((card, index) => (
          <TechCard
            key={card.id}
            card={card}
            index={index}
            isActive={false}
            animate={false}
            paused
          />
        ))}
      </div>
    </div>
  );
}
