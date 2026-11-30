"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { DAY2_THEMES, DAYS_COPY } from "@/data/event";
import FadeContent from "@/components/FadeContent";
import SplitText from "@/components/SplitText";

export function DaysSection() {
  const [tracksOpen, setTracksOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const tracksPanelId = "day2-tracks-panel";

  return (
    <section
      id="days"
      aria-labelledby="days-heading"
      className="section-y mx-auto max-w-6xl px-4 sm:px-8"
    >
      <FadeContent blur duration={0.65} threshold={0.05}>
        <p className="section-label">Domains 02</p>
        <SplitText
          text="Two days. One festival."
          tag="h2"
          splitType="words"
          effect="rise"
          trigger="view"
          threshold={0.05}
          rootMargin="-20px"
          delay={50}
          duration={0.5}
          className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-mist"
        />
        <p id="days-heading" className="sr-only">
          Two days. One festival.
        </p>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-dusk">
          {DAYS_COPY.connector}
        </p>
      </FadeContent>

      <div className="heading-gap grid grid-cols-1 gap-0 border border-hairline lg:grid-cols-2">
        {/* Day 1 */}
        <article className="border-b border-hairline p-5 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-lilac">
              {DAYS_COPY.day1.label}
            </span>
            <span className="text-xs text-mute tabular-nums">
              {DAYS_COPY.day1.date} · {DAYS_COPY.day1.passPrice}
            </span>
          </div>
          <h3 className="mt-5 font-display text-2xl sm:text-3xl font-semibold text-mist tracking-tight">
            {DAYS_COPY.day1.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-lilac">
            {DAYS_COPY.day1.theme}
          </p>
          <p className="mt-1 text-sm text-dusk">{DAYS_COPY.day1.tagline}</p>

          <div className="mt-8 space-y-6">
            {DAYS_COPY.day1.parts.map((part, i) => (
              <div key={part.title} className="flex gap-4">
                <span className="font-display text-xs text-mute tabular-nums pt-0.5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-mist">
                    {part.title}
                  </h4>
                  <p className="mt-1 text-sm text-dusk leading-relaxed">
                    {part.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* Day 2 */}
        <article className="p-5 sm:p-8">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-lilac">
              {DAYS_COPY.day2.label}
            </span>
            <span className="text-xs text-mute tabular-nums">
              {DAYS_COPY.day2.date} · {DAYS_COPY.day2.passPrice}
            </span>
          </div>
          <h3 className="mt-5 font-display text-2xl sm:text-3xl font-semibold text-mist tracking-tight">
            {DAYS_COPY.day2.title}
          </h3>
          <p className="mt-3 text-sm text-dusk leading-relaxed max-w-[54ch]">
            {DAYS_COPY.day2.description}
          </p>

          <ul className="mt-8 space-y-3 border-t border-hairline pt-6">
            {DAYS_COPY.day2.rules.map((rule) => (
              <li
                key={rule}
                className="flex gap-3 text-sm text-dusk leading-snug"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lilac" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <button
              type="button"
              aria-expanded={tracksOpen}
              aria-controls={tracksPanelId}
              onClick={() => setTracksOpen((prev) => !prev)}
              className="cta-ghost inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-raised/35 px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-tight backdrop-blur-sm active:scale-[0.98]"
            >
              <span>{tracksOpen ? "Hide tracks" : "View tracks"}</span>
              <ChevronDown
                className={`h-4 w-4 text-lilac ${shouldReduceMotion ? "" : "transition-transform duration-200"
                  } ${tracksOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {tracksOpen && (
                <motion.div
                  id={tracksPanelId}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1, height: "auto" }
                      : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
                  }
                  className="overflow-hidden"
                >
                  <div className="mt-5 divide-y divide-hairline border-y border-hairline">
                    {DAY2_THEMES.map((theme, i) => (
                      <div key={theme.id} className="flex items-start gap-3 py-3.5">
                        <span className="font-display text-sm text-lilac tabular-nums pt-0.5 shrink-0">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <h4 className="font-display text-sm sm:text-base font-semibold text-mist">
                            {theme.title}
                          </h4>
                          <p className="mt-0.5 text-xs sm:text-sm text-dusk leading-relaxed">
                            {theme.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </article>
      </div>
    </section>
  );
}
