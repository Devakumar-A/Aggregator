"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface GoldenHorizonProps {
  hero: ReactNode;
}

const HORIZON_PARTICLES = [
  { left: "24%", delay: 0, yOffset: -18 },
  { left: "41%", delay: 0.2, yOffset: -26 },
  { left: "58%", delay: 0.1, yOffset: -22 },
  { left: "74%", delay: 0.3, yOffset: -16 },
] as const;

export function GoldenHorizon({ hero }: GoldenHorizonProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const [canPin, setCanPin] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mqMotion.matches);
    updateMotion();
    mqMotion.addEventListener("change", updateMotion);

    const checkPin = () => {
      if (!heroWrapRef.current) return;
      const heroHeight = heroWrapRef.current.offsetHeight;
      setCanPin(heroHeight <= window.innerHeight + 2 && !mqMotion.matches);
    };

    checkPin();
    window.addEventListener("resize", checkPin);
    return () => {
      mqMotion.removeEventListener("change", updateMotion);
      window.removeEventListener("resize", checkPin);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Pause the 3D hero once the warm white panel covers it
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      window.dispatchEvent(
        new CustomEvent("starlight:hero-covered", {
          detail: { covered: latest >= 0.68 },
        })
      );
    });
    return () => {
      unsubscribe();
      window.dispatchEvent(
        new CustomEvent("starlight:hero-covered", {
          detail: { covered: false },
        })
      );
    };
  }, [scrollYProgress]);

  // 1. Hero dims slightly and scales to 0.96
  const heroScale = useTransform(scrollYProgress, [0, 0.55], [1, 0.96]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0.42]);

  // 2. Warm white panel rises over the hero
  const panelY = useTransform(scrollYProgress, [0.04, 0.62], [72, 0]);

  // 3. Thin gold line lights from the centre outward + soft glow above it
  const lineScaleX = useTransform(scrollYProgress, [0.05, 0.42], [0.12, 1]);
  const glowOpacity = useTransform(
    scrollYProgress,
    [0.04, 0.35, 0.68],
    [0.15, 0.95, 0]
  );

  // 4. Curve flattens as the panel reaches the top
  const archScaleY = useTransform(scrollYProgress, [0.35, 0.72], [1, 0.06]);
  const particleOpacity = useTransform(
    scrollYProgress,
    [0.1, 0.38, 0.65],
    [0, 0.85, 0]
  );

  if (reducedMotion) {
    return (
      <div className="relative bg-[#07080B]">
        <div>{hero}</div>
        <div className="relative -mt-12 w-full overflow-hidden bg-transparent">
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="block h-12 w-full"
            aria-hidden="true"
          >
            <path d="M0 64 Q 720 0 1440 64 L 1440 64 L 0 64 Z" fill="#FBF6EF" />
            <path
              d="M0 64 Q 720 0 1440 64"
              fill="none"
              stroke="#D4AD6A"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div ref={sectionRef} className="relative bg-[#07080B]">
      {/* Hero Wrapper: pinned only when full height fits */}
      <motion.div
        ref={heroWrapRef}
        className={canPin ? "sticky top-0 z-10 origin-center" : "relative z-10"}
        style={
          canPin
            ? {
                scale: heroScale,
                opacity: heroOpacity,
              }
            : undefined
        }
      >
        {hero}
      </motion.div>

      {/* Rising Warm White Horizon Panel */}
      <motion.div
        className="relative z-20 -mt-16 sm:-mt-20 w-full pointer-events-none"
        style={{ y: panelY }}
      >
        {/* Soft gold glow above the horizon */}
        <motion.div
          aria-hidden="true"
          className="mx-auto h-14 w-[78%] max-w-4xl rounded-full bg-[radial-gradient(ellipse_at_bottom,_rgba(212,173,106,0.42)_0%,_rgba(212,173,106,0)_72%)] blur-xl"
          style={{ opacity: glowOpacity }}
        />

        {/* Tiny gold particles */}
        <motion.div
          aria-hidden="true"
          className="relative mx-auto h-0 max-w-4xl"
          style={{ opacity: particleOpacity }}
        >
          {HORIZON_PARTICLES.map((p, idx) => (
            <span
              key={idx}
              className="absolute h-1.5 w-1.5 rounded-full bg-[#D4AD6A]"
              style={{
                left: p.left,
                top: `${p.yOffset}px`,
              }}
            />
          ))}
        </motion.div>

        {/* Curved Horizon Top Edge + Flattening Gold Line */}
        <motion.div
          className="relative w-full origin-bottom"
          style={{ scaleY: archScaleY }}
        >
          <svg
            viewBox="0 0 1440 84"
            preserveAspectRatio="none"
            className="block h-14 sm:h-20 w-full"
            aria-hidden="true"
          >
            <path d="M0 84 Q 720 0 1440 84 L 1440 84 L 0 84 Z" fill="#FBF6EF" />
          </svg>

          {/* Thin gold line lighting from the centre outward */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-full origin-center"
            style={{ scaleX: lineScaleX, opacity: glowOpacity }}
          >
            <svg
              viewBox="0 0 1440 84"
              preserveAspectRatio="none"
              className="block h-full w-full"
            >
              <path
                d="M0 84 Q 720 0 1440 84"
                fill="none"
                stroke="#D4AD6A"
                strokeWidth="2.2"
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
