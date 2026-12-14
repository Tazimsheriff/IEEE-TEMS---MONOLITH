"use client";

import Image from "next/image";
import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import { useTheme } from "@/components/ThemeProvider";
import {
  COMMUNITY_PARTNERS,
  SPONSORS,
  type PartnerSlot,
} from "@/data/event";

const TIER_LABEL: Record<PartnerSlot["tier"], string> = {
  title: "Title Sponsor",
  aiCredits: "AI Credits Sponsor",
  mentor: "Mentor Partner",
  gold: "Gold",
  silver: "Silver",
  partner: "Partner",
};

function PartnerCard({ slot }: { slot: PartnerSlot }) {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const tierText = slot.tierLabel ?? TIER_LABEL[slot.tier];
  const logoSrc =
    isLight && slot.logoLight ? slot.logoLight : (slot.logo ?? "");
  const isSvg = logoSrc.endsWith(".svg");

  const inner = (
    <div className="glass-panel flex min-h-[156px] flex-col items-center justify-center gap-3 rounded-[14px] px-8 py-7 text-center transition-colors hover:border-lilac/40 sm:min-h-[172px]">
      {slot.logo ? (
        isSvg ? (
          // Official brand SVGs (e.g. ElevenLabs) — keep clearance via padding
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logoSrc}
            alt={slot.logoAlt ?? slot.name}
            width={slot.logoWidth ?? 468}
            height={slot.logoHeight ?? 171}
            className="h-10 w-auto max-w-[min(100%,280px)] object-contain opacity-95 sm:h-12"
            draggable={false}
          />
        ) : (
          <Image
            src={logoSrc}
            alt={slot.logoAlt ?? slot.name}
            width={slot.logoWidth ?? 468}
            height={slot.logoHeight ?? 171}
            sizes="(max-width: 640px) 75vw, 280px"
            className={`h-16 w-auto object-contain opacity-95 sm:h-[76px] ${
              slot.invertInDark ? "sponsor-logo-invert-dark" : ""
            } ${slot.logoBackdrop ? "rounded-lg bg-white p-2" : ""}`.trim()}
          />
        )
      ) : (
        <span className="font-display text-lg font-semibold tracking-tight text-mist sm:text-xl">
          {slot.name}
        </span>
      )}
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-lilac">
        {tierText}
      </span>
    </div>
  );

  if (slot.href) {
    return (
      <a
        href={slot.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lilac/50"
      >
        {inner}
      </a>
    );
  }

  return inner;
}

function communityLogoItem(slot: PartnerSlot): LogoItem {
  if (slot.logo) {
    return {
      title: slot.name,
      href: slot.href,
      ariaLabel: slot.name,
      node: (
        <span className="inline-flex items-center gap-2.5 rounded-full border border-hairline bg-raised/50 px-3 py-1.5 whitespace-nowrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slot.logo}
            alt=""
            width={slot.logoWidth ?? 120}
            height={slot.logoHeight ?? 120}
            className={`w-auto rounded-md object-contain ${
              slot.labelWithLogo ? "h-8" : "h-10 max-w-[9rem]"
            }`}
            draggable={false}
          />
          {slot.labelWithLogo ? (
            <span className="font-display text-sm font-semibold tracking-tight text-mist">
              {slot.name}
            </span>
          ) : null}
        </span>
      ),
    };
  }

  return {
    title: slot.name,
    href: slot.href,
    ariaLabel: slot.name,
    node: (
      <span className="inline-flex items-center rounded-full border border-hairline bg-raised/50 px-4 py-2 font-display text-sm font-semibold tracking-tight text-mist whitespace-nowrap">
        {slot.name}
      </span>
    ),
  };
}

export function SponsorsPartnersSection() {
  const shouldReduceMotion = useReducedMotion();
  const titleSponsors = SPONSORS.filter((s) => s.tier === "title");
  const aiCreditsSponsors = SPONSORS.filter((s) => s.tier === "aiCredits");
  const mentorSponsors = SPONSORS.filter((s) => s.tier === "mentor");

  const communityLogos = useMemo(
    () => COMMUNITY_PARTNERS.map(communityLogoItem),
    [],
  );

  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="section-y"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-label">Sponsors 07</p>
          <h2
            id="sponsors-heading"
            className="mt-4 font-display text-3xl font-semibold tracking-tight text-mist sm:text-4xl"
          >
            Our sponsors &amp; partners
          </h2>
          <p className="mt-3 max-w-lg text-sm text-dusk">
            Brands and communities backing MONOLITH — more announcements soon.
          </p>
        </motion.div>

        {titleSponsors.length > 0 ? (
          <div className="heading-gap flex flex-col items-center text-center">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
              Title sponsor
            </p>
            <div className="w-full max-w-[360px]">
              {titleSponsors.map((slot) => (
                <PartnerCard key={slot.id} slot={slot} />
              ))}
            </div>
          </div>
        ) : null}

        {aiCreditsSponsors.length > 0 ? (
          <div className="mt-10 flex flex-col items-center text-center sm:mt-12">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
              AI Credits Sponsor
            </p>
            <div className="w-full max-w-[360px]">
              {aiCreditsSponsors.map((slot) => (
                <PartnerCard key={slot.id} slot={slot} />
              ))}
            </div>
          </div>
        ) : null}

        {mentorSponsors.length > 0 ? (
          <div className="mt-10 flex flex-col items-center text-center sm:mt-12">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
              Mentor Partner
            </p>
            <div className="w-full max-w-[360px]">
              {mentorSponsors.map((slot) => (
                <PartnerCard key={slot.id} slot={slot} />
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <div className="mt-10 sm:mt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
            Community partners
          </p>
          <h3 className="font-display text-xl font-semibold tracking-tight text-mist sm:text-2xl">
            Built with our community
          </h3>
        </div>

        <div className="mt-5 sm:mt-6">
          <LogoLoop
            logos={communityLogos}
            speed={shouldReduceMotion ? 0 : 90}
            direction="left"
            logoHeight={36}
            gap={40}
            pauseOnHover
            fadeOut
            fadeOutWidth={0.14}
            scaleOnHover
            muted={0.35}
            labels="hover"
            ariaLabel="Community partner logos"
            className="text-mist"
          />
        </div>
      </div>
    </section>
  );
}
