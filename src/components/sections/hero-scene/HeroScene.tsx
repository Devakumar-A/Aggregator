"use client";

import { Component, type ReactNode, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { BLOCK_MOBILE } from "@/lib/constants";
import { HERO_CARDS } from "./cards";
import { OrbitRings } from "./OrbitRings";
import { TechCard } from "./TechCard";
import { StaticScene } from "./StaticScene";

const DynamicHotelModel = dynamic(() => import("./HotelModel"), {
  ssr: false,
  loading: () => <div className="h-full w-full" aria-hidden="true" />,
});

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

interface HeroSceneProps {
  hasHotelImage: boolean;
}

export function HeroScene({ hasHotelImage }: HeroSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isDesktopOrTablet, setIsDesktopOrTablet] = useState(false);
  const [isBlockedMobile, setIsBlockedMobile] = useState(BLOCK_MOBILE);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [webGLSupported, setWebGLSupported] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isCoveredByHorizon, setIsCoveredByHorizon] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [modelReady, setModelReady] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 768px)");
    const mqBlocked = window.matchMedia("(max-width: 1023px) and (pointer: coarse)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setIsDesktopOrTablet(mqDesktop.matches);
      setIsBlockedMobile(BLOCK_MOBILE && mqBlocked.matches);
      setReducedMotion(mqMotion.matches);
    };

    update();
    setWebGLSupported(checkWebGLSupport());

    mqDesktop.addEventListener("change", update);
    mqBlocked.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqDesktop.removeEventListener("change", update);
      mqBlocked.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    const onHeroCovered = (event: Event) => {
      const customEvent = event as CustomEvent<{ covered?: boolean }>;
      setIsCoveredByHorizon(Boolean(customEvent.detail?.covered));
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("starlight:hero-covered", onHeroCovered);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("starlight:hero-covered", onHeroCovered);
    };
  }, []);

  const paused = !isInView || isCoveredByHorizon || !isTabVisible || reducedMotion;
  const useInteractiveScene =
    isDesktopOrTablet && !isBlockedMobile && !reducedMotion;

  useEffect(() => {
    if (!useInteractiveScene || hasHotelImage || !webGLSupported) return;
    let cancelled = false;
    const enable = () => {
      if (!cancelled) setModelReady(true);
    };
    const onInteract = () => {
      enable();
      cleanup();
    };
    const cleanup = () => {
      window.removeEventListener("pointerdown", onInteract);
      window.removeEventListener("keydown", onInteract);
      window.removeEventListener("scroll", onInteract);
    };
    window.addEventListener("pointerdown", onInteract, { passive: true, once: true });
    window.addEventListener("keydown", onInteract, { passive: true, once: true });
    window.addEventListener("scroll", onInteract, { passive: true, once: true });
    const t = window.setTimeout(() => {
      enable();
      cleanup();
    }, 2600);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      cleanup();
    };
  }, [useInteractiveScene, hasHotelImage, webGLSupported]);

  useEffect(() => {
    if (!useInteractiveScene || paused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_CARDS.length);
    }, 1500);

    return () => window.clearInterval(timer);
  }, [useInteractiveScene, paused]);

  return (
    <div
      ref={containerRef}
      className={`w-full ${paused ? "scene-paused" : ""}`}
    >
      {!useInteractiveScene ? (
        <StaticScene hasHotelImage={hasHotelImage} />
      ) : (
        <WebGLErrorBoundary
          fallback={<StaticScene hasHotelImage={hasHotelImage} />}
        >
          <div
            role="img"
            aria-label="Starlight Hotels 3D property connected to Website, Mobile App, Booking Engine, Inventory Management, Channel Manager, Reservation Management, and Reporting & Analytics"
            className="relative mx-auto w-full max-w-[740px] aspect-[74/61]"
          >
            {/* Rings + Dotted Connectors + Travelling Orbit Particles */}
            <OrbitRings
              activeIndex={activeIndex}
              animate={!reducedMotion}
              paused={paused}
            />

            {/* Platform Glow + Soft Floor Reflection */}
            <div
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: "49%", top: "72%", width: "54%", height: "22%" }}
              aria-hidden="true"
            >
              <div className="h-full w-full rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(212,173,106,0.28)_0%,_rgba(17,19,24,0.65)_55%,_transparent_75%)] blur-md" />
            </div>

            {/* Centre 3D Hotel (Image if present, else R3F WebGL model) */}
            <div
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{ left: "49%", top: "54%", width: "46%", height: "54%" }}
            >
              {hasHotelImage ? (
                <Image
                  src="/images/hotel-3d.webp"
                  alt="Starlight boutique hotel architectural model"
                  fill
                  sizes="(min-width: 1024px) 340px, 46vw"
                  className="object-contain"
                />
              ) : webGLSupported && modelReady ? (
                <DynamicHotelModel paused={paused} />
              ) : (
                <StaticScene hasHotelImage={false} />
              )}
            </div>

            {/* 7 HTML Tech Cards */}
            {HERO_CARDS.map((card, index) => (
              <TechCard
                key={card.id}
                card={card}
                index={index}
                isActive={index === activeIndex}
                animate={!reducedMotion}
                paused={paused}
              />
            ))}
          </div>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
