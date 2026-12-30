"use client";

import { motion } from "motion/react";
import { HERO_CARDS, HERO_CENTER } from "./cards";

interface OrbitRingsProps {
  activeIndex: number;
  animate: boolean;
  paused: boolean;
}

/**
 * Stage viewBox uses 740 x 610 (matching aspect-ratio 74/61)
 * so percentage (x, y) maps directly as (x * 7.4, y * 6.1).
 */
const W = 740;
const H = 610;
const toX = (pct: number) => (pct / 100) * W;
const toY = (pct: number) => (pct / 100) * H;

const OUTER_ORBIT_PATH =
  "M 70,317 A 300,242 0 1,0 670,317 A 300,242 0 1,0 70,317 Z";

const PARTICLE_DURATIONS = [18, 22, 20, 24, 19];
const PARTICLE_DELAYS = [0, -4, -8, -12, -15];

export function OrbitRings({ activeIndex, animate, paused }: OrbitRingsProps) {
  const cx = toX(HERO_CENTER.x);
  const cy = toY(HERO_CENTER.y);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="orbitGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D4AD6A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#D4AD6A" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer gold elliptical orbit passing behind the cards */}
      {animate ? (
        <motion.ellipse
          cx={370}
          cy={317}
          rx={300}
          ry={242}
          stroke="rgba(212, 173, 106, 0.28)"
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />
      ) : (
        <ellipse
          cx={370}
          cy={317}
          rx={300}
          ry={242}
          stroke="rgba(212, 173, 106, 0.28)"
          strokeWidth="1.2"
        />
      )}

      {/* Inner dotted ring around the building, rotating very slowly */}
      <g
        className={animate ? "orbit-spin-slow" : undefined}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      >
        <ellipse
          cx={cx}
          cy={cy + 26}
          rx={185}
          ry={118}
          stroke="rgba(212, 173, 106, 0.32)"
          strokeWidth="1.2"
          strokeDasharray="3 7"
        />
      </g>

      {/* Thin dotted connectors from the hotel to the 7 cards */}
      {HERO_CARDS.map((card, index) => {
        const tx = toX(card.x);
        const ty = toY(card.y);
        const isActive = index === activeIndex;

        return (
          <g key={card.id}>
            <line
              x1={cx}
              y1={cy}
              x2={tx}
              y2={ty}
              stroke={
                isActive
                  ? "rgba(212, 173, 106, 0.78)"
                  : "rgba(212, 173, 106, 0.24)"
              }
              strokeWidth={isActive ? 1.6 : 1}
              strokeDasharray="3 6"
              style={{
                transition: "stroke 450ms ease, stroke-width 450ms ease",
              }}
            />
          </g>
        );
      })}

      {/* 5 small gold particles travelling along the outer orbit */}
      {animate &&
        !paused &&
        PARTICLE_DURATIONS.map((dur, idx) => (
          <circle
            key={idx}
            r={idx % 2 === 0 ? 2.5 : 2}
            fill="#D4AD6A"
            opacity={0.78}
          >
            <animateMotion
              dur={`${dur}s`}
              begin={`${PARTICLE_DELAYS[idx]}s`}
              repeatCount="indefinite"
              path={OUTER_ORBIT_PATH}
            />
          </circle>
        ))}
    </svg>
  );
}
