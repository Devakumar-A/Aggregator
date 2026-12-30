"use client";

import { motion } from "motion/react";
import {
  BedDouble,
  CalendarCheck,
  ChartColumn,
  Laptop,
  Layers,
  MousePointerClick,
  Smartphone,
} from "lucide-react";
import type { HeroCardConfig, HeroCardIconName } from "./cards";

const ICON_MAP: Record<HeroCardIconName, typeof Layers> = {
  Layers,
  Smartphone,
  CalendarCheck,
  ChartColumn,
  MousePointerClick,
  BedDouble,
  Laptop,
};

interface TechCardProps {
  card: HeroCardConfig;
  index: number;
  isActive: boolean;
  animate: boolean;
  paused: boolean;
}

export function TechCard({
  card,
  index,
  isActive,
  animate,
  paused,
}: TechCardProps) {
  const Icon = ICON_MAP[card.icon];

  if (!animate) {
    return (
      <div
        className="absolute z-20 w-[18%] min-w-[98px] -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${card.x}%`,
          top: `${card.y}%`,
        }}
      >
        <div
          className="flex flex-col items-center gap-1.5 rounded-xl border border-[#D4AD6A]/35 bg-[#111318]/85 px-2.5 py-2.5 text-center backdrop-blur-md shadow-[0_12px_30px_rgba(0,0,0,0.55)]"
          style={{ transform: `rotate(${card.angle}deg)` }}
        >
          <Icon className="h-4 w-4 shrink-0 text-[#D4AD6A]" aria-hidden="true" />
          <span className="text-[11px] font-medium leading-tight text-[#F7F4EE]">
            {card.label}
          </span>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="absolute z-20 w-[18%] min-w-[98px] -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${card.x}%`,
        top: `${card.y}%`,
      }}
      initial={{ opacity: 0, scale: 0.88, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: 0.55 + index * 0.14,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        animate={
          paused
            ? { y: 0 }
            : {
                y: [0, -6, 0],
              }
        }
        transition={
          paused
            ? { duration: 0.2 }
            : {
                duration: 4.8 + (index % 3) * 0.7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.45,
              }
        }
      >
        <div
          className={`flex flex-col items-center gap-1.5 rounded-xl border px-2.5 py-2.5 text-center backdrop-blur-md transition-all duration-500 ${
            isActive
              ? "border-[#D4AD6A] bg-[#111318]/95 shadow-[0_0_24px_rgba(212,173,106,0.32)]"
              : "border-[#D4AD6A]/30 bg-[#111318]/80 shadow-[0_12px_28px_rgba(0,0,0,0.5)]"
          }`}
          style={{ transform: `rotate(${card.angle}deg)` }}
        >
          <Icon
            className={`h-4 w-4 shrink-0 transition-colors duration-500 ${
              isActive ? "text-[#E2C285]" : "text-[#D4AD6A]"
            }`}
            aria-hidden="true"
          />
          <span className="text-[11px] font-medium leading-tight text-[#F7F4EE]">
            {card.label}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
