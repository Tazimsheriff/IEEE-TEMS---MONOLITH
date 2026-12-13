"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";

const Lanyard = dynamic(() => import("@/components/Lanyard"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-44 w-32 animate-pulse rounded-2xl border border-hairline bg-raised/60" />
    </div>
  ),
});

type SpeakerCard = {
  id: string;
  name: string;
  role: string;
  badge: string;
  tag?: string;
  workshopDay?: string;
  workshopDuration?: string;
  frontImage: string;
  frontImageLight?: string;
  backImage?: string;
  backImageLight?: string;
  photo?: string;
  photoAlt?: string;
  photoPosition?: string;
  imageFit?: "cover" | "contain";
  finish?: "glossy" | "matte" | "holographic" | "metallic";
  topics?: string[];
  workshopTitle?: string;
  workshopDescription?: string;
  bio?: string;
  featured?: boolean;
};

const SPEAKERS: SpeakerCard[] = [
  {
    id: "thiaga",
    name: "Mr. Thiyaga B",
    role: "AVP of CaratLane (A TATA Product)",
    badge: "Featured · Day 1 · 40–45 min + Q&A",
    frontImage: "/speakers/thiaga-front.png",
    frontImageLight: "/speakers/thiaga-front-light.png",
    backImage: "/speakers/thiaga-back.svg",
    backImageLight: "/speakers/thiaga-back-light.svg",
    imageFit: "cover",
    finish: "glossy",
    topics: [
      "Leadership & Decision-Making",
      "From Student Projects to Startups",
      "Engineers in Management",
    ],
    featured: true,
  },
  {
    id: "reshma-g-v-s",
    name: "Ms. Reshma G.V.S.",
    role: "AI Developer & Notion Campus Leader",
    badge: "Workshop",
    tag: "Workshop",
    // Set both once confirmed to render "<WORKSHOP_DAY> · <DURATION>" on the badge info.
    workshopDay: undefined,
    workshopDuration: undefined,
    frontImage: "/speakers/reshma-front.png",
    frontImageLight: "/speakers/reshma-front-light.png",
    backImage: "/speakers/reshma-back.svg",
    backImageLight: "/speakers/reshma-back-light.svg",
    photo: "/speakers/reshma-g-v-s.jpg",
    photoAlt: "Reshma G.V.S.",
    photoPosition: "45% 25%",
    imageFit: "cover",
    finish: "glossy",
    workshopTitle: "Notion Made Easy",
    workshopDescription:
      "A beginner-friendly workshop on using Notion to organize your academic, personal and professional life: dashboards, tasks, templates, databases, Notion AI and productivity hacks.",
    bio: "AI Developer and Notion Campus Leader with experience in Agentic AI workflows and product development. She has led student communities and organized workshops promoting productivity through Notion.",
    featured: true,
  },
  {
    id: "keerthana-mg",
    name: "Ms. Keerthana MG",
    role: "Software Developer & Hackathon Lead",
    badge: "Jury · Day 2",
    frontImage: "/speakers/keerthana-front.png",
    frontImageLight: "/speakers/keerthana-front-light.png",
    backImage: "/speakers/keerthana-back.svg",
    backImageLight: "/speakers/keerthana-back-light.svg",
    photo: "/speakers/keerthana-mg.jpg",
    photoAlt: "Keerthana MG",
    photoPosition: "63% 27%",
    imageFit: "cover",
    finish: "glossy",
    bio: "Keerthana MG is a software developer building sustainable, market-ready solutions across web, app and machine learning. She leads hackathon teams that turn ideas into products, and as a blogger she explains technical concepts to technical and business audiences.",
    featured: true,
  },
  {
    id: "aravind-aj",
    name: "Mr. Aravind Kumar J",
    role: "Engineering Lead, Freshworks",
    badge: "Jury · Day 2",
    frontImage: "/speakers/aravind-front.png",
    frontImageLight: "/speakers/aravind-front-light.png",
    backImage: "/speakers/aravind-back.svg",
    backImageLight: "/speakers/aravind-back-light.svg",
    photo: "/speakers/aravind-aj.jpg",
    photoAlt: "Aravind Kumar J",
    photoPosition: "50% 30%",
    imageFit: "cover",
    finish: "glossy",
    bio: "Aravind Kumar J (AJ) is an Engineering Lead at Freshworks with over 11 years of experience in software engineering, building scalable full-stack web applications. He leads Digital Dreamers Den (D3), a full-stack AI developer community that helps developers learn, share knowledge and explore emerging technologies.",
    featured: true,
  },
  {
    id: "tba-2",
    name: "To be added",
    role: "Speaker slot · Details coming soon",
    badge: "Speaker 03",
    frontImage: "/speakers/tba-2.svg",
    finish: "matte",
  },
];

function SpeakerLanyard({
  speaker,
  enableIntro,
}: {
  speaker: SpeakerCard;
  enableIntro: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const { theme } = useTheme();
  const isLight = theme === "light";

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setActive(true);
      },
      { rootMargin: "120px 0px", threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hasWorkshopSchedule =
    Boolean(speaker.workshopDay) && Boolean(speaker.workshopDuration);

  const frontImage =
    isLight && speaker.frontImageLight
      ? speaker.frontImageLight
      : speaker.frontImage;
  const backImage =
    isLight && speaker.backImageLight
      ? speaker.backImageLight
      : (speaker.backImage ?? speaker.frontImage);

  return (
    <article className="flex h-full flex-col gap-5">
      <div
        ref={stageRef}
        className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-hairline bg-deep/40 sm:h-[400px]"
      >
        {active ? (
          <Lanyard
            key={`${speaker.id}-${theme}`}
            frontImage={frontImage}
            backImage={backImage}
            strapImage="/speakers/strap.svg"
            imageFit={speaker.imageFit ?? "cover"}
            cardColor={isLight ? "#e5f2fb" : "#08121f"}
            orientation="portrait"
            finish={speaker.finish ?? "glossy"}
            cornerRadius={0.35}
            size={0.62}
            anchor="center"
            strapLength={0.38}
            strapColor={isLight ? "#00629b" : "#7dd3fc"}
            strapWidth={0.7}
            metal="silver"
            gravity={1}
            damping={0.55}
            elasticity={0.5}
            breeze={0.35}
            interactive
            intro={enableIntro}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-44 w-32 animate-pulse rounded-2xl border border-hairline bg-raised/60" />
          </div>
        )}
        <p className="pointer-events-none absolute bottom-3 left-0 right-0 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-mist/80">
          Drag · click to flip
        </p>
      </div>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start gap-4">
          {speaker.photo ? (
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-hairline bg-raised/60 sm:h-[72px] sm:w-[72px]">
              <Image
                src={speaker.photo}
                alt={speaker.photoAlt ?? speaker.name}
                fill
                sizes="(max-width: 640px) 64px, 72px"
                className="object-cover"
                style={{ objectPosition: speaker.photoPosition ?? "45% 25%" }}
              />
            </div>
          ) : null}

          <div className="min-w-0 flex-1">
            {speaker.tag ? (
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`glass-surface-lite inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                    isLight ? "text-[#00629b]" : "text-sky-300"
                  }`}
                >
                  {speaker.tag}
                </span>
                {hasWorkshopSchedule ? (
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-mute">
                    {speaker.workshopDay} · {speaker.workshopDuration}
                  </span>
                ) : null}
              </div>
            ) : (
              <p
                className={`text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] ${
                  isLight ? "text-[#00629b]" : "text-sky-300"
                }`}
              >
                {speaker.badge}
              </p>
            )}

            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-mist sm:text-[1.75rem]">
              {speaker.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-mist/80">{speaker.role}</p>
          </div>
        </div>

        {speaker.topics ? (
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-hairline pt-4">
            {speaker.topics.map((topic) => (
              <li key={topic} className="text-sm text-mute">
                {topic}
              </li>
            ))}
          </ul>
        ) : null}

        {(speaker.workshopTitle && speaker.workshopDescription) || speaker.bio ? (
          <div className="mt-5 space-y-3 border-t border-hairline pt-4">
            {speaker.workshopTitle && speaker.workshopDescription ? (
              <>
                <p className="font-display text-base font-semibold text-mist">
                  {speaker.workshopTitle}
                </p>
                <p className="text-sm leading-relaxed text-dusk">
                  {speaker.workshopDescription}
                </p>
              </>
            ) : null}
            {speaker.bio ? (
              <p className="text-sm leading-relaxed text-mute">
                {speaker.bio}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function SpeakersSection() {
  const shouldReduceMotion = useReducedMotion();
  const featuredSpeakers = SPEAKERS.filter((s) => s.featured);
  const upcomingSpeakers = SPEAKERS.filter((s) => !s.featured);

  return (
    <section
      id="speakers"
      aria-labelledby="speakers-heading"
      className="section-y mx-auto max-w-6xl px-4 sm:px-8"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <p className="section-label">Speakers 04</p>
        <h2
          id="speakers-heading"
          className="mt-4 font-display text-3xl font-semibold tracking-tight text-mist sm:text-4xl"
        >
          Meet Our Speakers
        </h2>
        <p className="mt-3 max-w-lg text-sm text-dusk">
          Industry leaders bridging engineering, product, and management. Pull the
          badge, stretch the strap, click to flip.
        </p>
      </motion.div>

      <div className="heading-gap flex flex-col gap-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          {featuredSpeakers.map((speaker, idx) => (
            <motion.div
              key={speaker.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : idx * 0.06 }}
              className="flex"
            >
              <SpeakerLanyard
                speaker={speaker}
                enableIntro={!shouldReduceMotion}
              />
            </motion.div>
          ))}
        </div>

        {upcomingSpeakers.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {upcomingSpeakers.map((speaker) => (
              <div
                key={speaker.id}
                className="rounded-xl border border-dashed border-edge bg-deep/30 px-5 py-5"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-lilac">
                  {speaker.badge}
                </p>
                <p className="mt-2 font-display text-lg font-medium text-mist">
                  {speaker.name}
                </p>
                <p className="mt-1 text-xs text-dusk">{speaker.role}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
