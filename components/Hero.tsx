"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Info } from "lucide-react";
import { EVENT, HERO_COPY, getDisplayVenue } from "@/data/event";
import { ChapterLogoMark } from "@/components/ChapterLogoMark";
import { ChapterModal } from "@/components/ChapterModal";
import { Countdown } from "@/components/Countdown";
import Magnet from "@/components/Magnet";
import DotGrid from "@/components/DotGrid";
import LaserFlow from "@/components/LaserFlow";
import PixelTrail from "@/components/PixelTrail.jsx";
import { useTheme } from "@/components/ThemeProvider";

function useIsCompact() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px), (pointer: coarse)");
    const sync = () => setCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return compact;
}

export function Hero() {
  const venue = getDisplayVenue();
  const laserSurfaceRef = useRef<HTMLDivElement>(null);
  const compact = useIsCompact();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const shouldReduceMotion = useReducedMotion();
  const [chapterOpen, setChapterOpen] = useState(false);

  return (
    <section
      id="top"
      aria-label="MONOLITH festival overview"
      className="relative w-full overflow-x-clip bg-void"
    >
      {/* Sticky stage: DotGrid + laser + pixel trail reverse cleanly on scroll-up */}
      <div
        className="sticky top-0 z-0 h-[100svh] w-full overflow-hidden"
        style={{ position: "sticky" }}
        aria-hidden="true"
      >
        {!compact && (
          <div className={`absolute inset-0 ${isLight ? "opacity-30" : "opacity-40"}`}>
            <DotGrid
              dotSize={3}
              gap={30}
              baseColor={isLight ? "#c4b5e0" : "#2a1a45"}
              activeColor={isLight ? "#4c1d95" : "#9867e1"}
              proximity={130}
              shockRadius={260}
              shockStrength={2.5}
              tension={0.45}
              returnDuration={1.2}
              className="h-full w-full"
            />
          </div>
        )}
        <div className="hero-atmosphere pointer-events-none absolute inset-0" />

        {!compact && (
          <div className="pointer-events-none absolute inset-0 z-[1]">
            <PixelTrail
              gridSize={42}
              trailSize={0.09}
              maxAge={420}
              interpolate={5}
              color="#9867e1"
              trailColor="#5f279e"
              gooeyFilter={{ strength: 2 }}
              glow={0.45}
              shine={0.55}
              sparkle={0.15}
            />
          </div>
        )}

        <div className="laser-drip-layer pointer-events-none absolute inset-0 z-[2]">
          <LaserFlow
            surfaceRef={laserSurfaceRef}
            color={isLight ? "#7c3aed" : "#9867e1"}
            theme="dark"
            intensity={compact ? 1.65 : 1.8}
            beamWidth={compact ? 1.85 : 2.0}
            flare={compact ? 1.1 : 1.25}
            spread={compact ? 1.15 : 1.3}
            spill={compact ? 0.9 : 1.05}
            fog={compact ? 0.06 : 0.1}
            dust={compact ? 0.55 : 1.0}
            streaks={compact ? 0.95 : 1.35}
            dots={compact ? 0.35 : 0.65}
            pulse={compact ? 0.85 : 1.1}
            speed={compact ? 0.75 : 1}
            beamPosition={0.5}
            surfaceLevel={0.72}
            mouseInteraction={!compact}
            intro={!compact}
            dpr={compact ? 1.25 : undefined}
          />
        </div>
      </div>

      <div className="relative z-10 -mt-[100svh]">
        <div className="relative z-[1] flex min-h-[100svh] w-full flex-col justify-end pt-20 sm:pt-24">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 pb-2 text-center sm:px-8 sm:pb-3">
            <div className="hero-title relative inline-flex w-full max-w-[min(100%,22rem)] flex-col items-stretch sm:max-w-none sm:w-auto">
              <div
                ref={laserSurfaceRef}
                aria-hidden="true"
                className="laser-strike-line h-px w-full shrink-0"
              />
              <h1 className="title-laser-text relative z-[2] -mt-px select-none text-center font-sans text-[clamp(2.75rem,14vw,10rem)] font-black uppercase leading-none tracking-tighter">
                MONOLITH
              </h1>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-4 flex w-full max-w-full justify-center"
            >
              <button
                type="button"
                className="chapter-trigger"
                aria-label="About IEEE TEMS Sairam Chapter"
                aria-haspopup="dialog"
                aria-expanded={chapterOpen}
                onClick={() => setChapterOpen(true)}
              >
                <span className="flex max-w-full flex-col items-center">
                  <ChapterLogoMark priority />
                  <span className="mt-2 inline-flex max-w-full items-center justify-center gap-1 text-center text-[10px] uppercase tracking-[0.14em] text-mute sm:text-xs sm:tracking-[0.16em] sm:text-sm">
                    <span>By IEEE TEMS Sairam Chapter</span>
                    <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </motion.div>

            <div className="mt-2 flex flex-col items-center gap-2 sm:mt-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-mist sm:text-sm sm:tracking-[0.2em] sm:text-base">
                {EVENT.EVENT_DATES.shortRange}
              </p>
              <p className="max-w-xl px-1 text-sm leading-relaxed text-dusk sm:text-base">
                A two-day festival for builders who stay{" "}
                <em className="font-accent text-lilac">obsessed</em>
                {" · "}
                {venue}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-mute sm:text-xs sm:tracking-[0.16em] sm:text-sm">
                Management Summit · Sprintathon
              </p>
              <p
                className="mt-1 rounded-full border border-lilac/35 bg-lilac/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-lilac sm:text-xs sm:tracking-[0.18em]"
                role="status"
              >
                {HERO_COPY.registrationEnds}
              </p>
            </div>

            <div className="mt-3 w-full max-w-md sm:mt-4 sm:max-w-none">
              <Suspense fallback={null}>
                <Countdown />
              </Suspense>
            </div>

            <div className="mt-3 flex w-full max-w-sm flex-col items-center justify-center gap-3 sm:mt-4 sm:max-w-none sm:w-auto sm:flex-row">
              <Magnet
                padding={40}
                magnetStrength={2}
                disabled={compact}
                className="w-full sm:w-auto"
              >
                <a
                  href="#passes"
                  className="cta-primary inline-flex min-h-12 w-full items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold tracking-tight active:scale-[0.98] sm:w-auto"
                >
                  Register Now
                </a>
              </Magnet>
              <Magnet
                padding={40}
                magnetStrength={2}
                disabled={compact}
                className="w-full sm:w-auto"
              >
                <a
                  href="#about"
                  className="cta-ghost inline-flex min-h-12 w-full items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold tracking-tight active:scale-[0.98] sm:w-auto"
                >
                  Explore
                </a>
              </Magnet>
            </div>

            <a
              href="#about"
              aria-label="Scroll to about"
              className="mt-1 flex flex-col items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-mute transition-colors hover:text-lilac sm:mt-2"
            >
              <span>Scroll</span>
              <ArrowDown
                className="h-3.5 w-3.5 animate-bounce text-lilac"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div id="hero-end" className="section-rule w-full scroll-mt-24" />
      </div>
      <ChapterModal open={chapterOpen} onClose={() => setChapterOpen(false)} />
    </section>
  );
}
