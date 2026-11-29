"use client";

import { useId } from "react";
import { ArrowUpRight } from "lucide-react";
import { CHAPTER_LINKEDIN_URL, CHAPTER_OVERVIEW } from "@/data/chapter";
import { ChapterLogoMark } from "@/components/ChapterLogoMark";
import { GlassModal } from "@/components/GlassModal";

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M7.05 9.35H4.6V19h2.45V9.35zM5.82 4.7a1.42 1.42 0 1 0 .02 2.84 1.42 1.42 0 0 0-.02-2.84zM19.4 19h-2.44v-4.72c0-1.12-.02-2.57-1.57-2.57-1.57 0-1.81 1.22-1.81 2.48V19H11.1V9.35h2.35v1.32h.03c.33-.62 1.13-1.27 2.32-1.27 2.48 0 2.94 1.63 2.94 3.75V19z"
      />
    </svg>
  );
}

export function ChapterModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const titleId = useId();

  return (
    <GlassModal
      open={open}
      onClose={onClose}
      labelledBy={titleId}
      motionKey="chapter-overview"
    >
      <div className="chapter-dialog-scroll">
        <div className="flex flex-col items-center text-center">
          <ChapterLogoMark decorative />
          <h2
            id={titleId}
            className="mt-4 font-display text-2xl font-semibold tracking-tight text-mist"
          >
            {CHAPTER_OVERVIEW.title}
          </h2>
          <p className="mt-2 max-w-md text-[11px] uppercase tracking-[0.14em] text-mute sm:text-xs sm:tracking-[0.16em]">
            {CHAPTER_OVERVIEW.label}
          </p>
          <p className="mt-2 text-sm text-dusk">{CHAPTER_OVERVIEW.affiliation}</p>
        </div>

        <div className="mt-6 space-y-5 text-left">
          <section aria-labelledby="chapter-about-heading">
            <h3
              id="chapter-about-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lilac"
            >
              About
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-dusk">
              {CHAPTER_OVERVIEW.about}
            </p>
          </section>

          <section aria-labelledby="chapter-vision-heading">
            <h3
              id="chapter-vision-heading"
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lilac"
            >
              Our Vision
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-dusk">
              {CHAPTER_OVERVIEW.vision}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CHAPTER_OVERVIEW.chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-edge bg-[color-mix(in_srgb,var(--brand)_12%,transparent)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-lilac"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-6 flex justify-center">
          <a
            href={CHAPTER_LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="IEEE TEMS Sairam Chapter on LinkedIn (opens in a new tab)"
            className="chapter-linkedin-pill"
          >
            <LinkedInMark />
            <span>IEEE TEMS Sairam Chapter</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </GlassModal>
  );
}
