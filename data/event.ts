import { CHAPTER_LINKEDIN_URL } from "@/data/chapter";
import { PASS_FORMS } from "@/data/passes";

export const DEFAULT_VENUE = "Venue to be announced";

export interface ScheduleItem {
  time: string;
  title: string;
  nested?: {
    time: string;
    title: string;
  }[];
}

export interface JudgingBar {
  criterion: string;
  weight: number;
}

export interface DayTheme {
  id: "healthcare" | "robotics" | "cybersecurity" | "fintech";
  title: string;
  description: string;
}

export interface PassOption {
  id: "day1" | "day2" | "full";
  name: string;
  price: string;
  subtitle: string;
  detail: string;
  badge?: string;
  buttonLabel: string;
  urlKey: "day1" | "day2" | "full";
  featured?: boolean;
  /** Shows a Sold out ribbon and disables registration for this pass. */
  soldOut?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CoordinatorContact {
  name: string;
  phone: string;
}

export interface EventConfig {
  EVENT_DATES: {
    day1: string;
    day2: string;
    shortRange: string;
  };
  EVENT_START_ISO: string;
  VENUE: string;
  REG_URLS: {
    day1: string;
    day2: string;
    full: string;
  };
  SOCIALS: {
    instagram: string;
    linkedin: string;
  };
  CONTACT: {
    phone: string;
    email: string;
  };
  ORGANISER: string;
  COORDINATORS: readonly CoordinatorContact[];
  SPEAKER: string;
  LOCATION: {
    name: string;
    mapsUrl: string;
    embedUrl: string;
  };
}

export const EVENT: EventConfig = {
  EVENT_DATES: {
    day1: "Tuesday 22 December 2026",
    day2: "Wednesday 23 December 2026",
    shortRange: "22-23 December 2026",
  },
  EVENT_START_ISO: "2026-12-22T09:00:00+05:30",
  VENUE: "Apple Hall",
  REG_URLS: {
    day1: PASS_FORMS.day1.formUrl,
    day2: PASS_FORMS.day2.formUrl,
    full: PASS_FORMS.both.formUrl,
  },
  SOCIALS: {
    instagram: "https://instagram.com/REPLACE", // TODO: Replace with IEEE TEMS Sairam Chapter / MONOLITH Instagram URL
    linkedin: CHAPTER_LINKEDIN_URL,
  },
  CONTACT: {
    phone: "+91 XXXXX XXXXX", // TODO: Replace with student coordinator or organiser phone number
    email: "hello@REPLACE.com", // TODO: Replace with official contact email
  },
  ORGANISER: "IEEE TEMS Sairam Chapter",
  COORDINATORS: [
    { name: "Giriprasad K", phone: "+91 94444 97574" },
    { name: "Tazim Sheriff R", phone: "+91 96770 54449" },
    { name: "Thanishka Yogesh", phone: "+91 90256 58705" },
    { name: "Mithrahasini T S", phone: "+91 99622 64193" },
    { name: "Surya S", phone: "+91 73389 27172" },
    { name: "Sathya P", phone: "+91 88070 20505" },
  ],
  SPEAKER: "Mr. Thiyaga B, AVP of CaratLane",
  LOCATION: {
    name: "Sri Sai Ram Engineering College",
    mapsUrl: "https://maps.app.goo.gl/Swo6m9JaxSHrvm4U7",
    // Embed for Sai Ram Engineering College (12.9602171, 80.0574071)
    embedUrl:
      "https://maps.google.com/maps?q=Sri+Sairam+Engineering+College%2C+Chennai&ll=12.9602171,80.0574071&z=16&output=embed",
  },
};

export function getDisplayVenue(): string {
  const trimmed = EVENT.VENUE.trim();
  return trimmed.length > 0 ? trimmed : DEFAULT_VENUE;
}

export const HERO_COPY = {
  subline: "A two-day technology festival. Lead on Day 1, build on Day 2.",
  primaryCta: "Register",
  secondaryCta: "See the schedule",
  registrationEnds: "Registrations end 15 December",
};

export const ABOUT_COPY = {
  title: "What is MONOLITH",
  description:
    "MONOLITH is a two-day festival for students who want to move from ideas to working solutions. Day 1 is a management summit with an industry speaker, a networking quest and a team pitch challenge. Day 2 is a Sprintathon where teams build technology solutions to real-world problems. Join for one day or both.",
  goals: [
    "Encourage innovation and creative thinking",
    "Apply technical knowledge in practice",
    "Build teamwork and problem-solving skills",
    "Get hands-on with emerging technologies",
    "Meet people from other colleges and fields",
  ],
};

export const DAYS_COPY = {
  title: "Two days",
  connector: "Problem statements are released on Day 1.",
  day1: {
    label: "Day 1",
    date: "22 December",
    title: "Management Summit",
    theme: "Lead. Debate. Build.",
    tagline: "Where management meets technology.",
    passPrice: "₹100",
    parts: [
      {
        title: "Industry speaker session",
        description: `Leadership, innovation, entrepreneurship and the role of engineers in management. Speaker: ${EVENT.SPEAKER}.`,
      },
      {
        title: "Find Your Co-Founder",
        description:
          "A networking quest called the Collaboration Quest, where you meet people from other colleges and skills and finish by forming teams.",
      },
      {
        title: "Team pitch challenge",
        description:
          "Teams of 3-4 pick a real-world problem, then pitch for 3-4 minutes followed by 2 minutes of questions.",
      },
    ],
  },
  day2: {
    label: "Day 2",
    date: "23 December",
    title: "6 Hour Sprintathon",
    description:
      "Teams of 2-4 build a working solution to a problem statement. Open to all engineering students.",
    passPrice: "₹150",
    rules: [
      "Bring your own laptop",
      "Any language, framework, AI tool or resource is allowed",
      "Each team demos to the judges",
    ],
  },
};

export const DAY2_THEMES: DayTheme[] = [
  {
    id: "healthcare",
    title: "Healthcare technology",
    description: "Solutions that improve healthcare access and services",
  },
  {
    id: "robotics",
    title: "Robotics",
    description: "Automation and intelligent robotic systems, simulation",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Digital security, data protection and cyber threat detection",
  },
  {
    id: "fintech",
    title: "FinTech",
    description: "Digital payments, financial management and financial security",
  },
];

export const SCHEDULE_DATA: {
  note: string;
  day1: ScheduleItem[];
  day2: ScheduleItem[];
} = {
  note: "Both days run 9:00 AM to 4:00 PM. Timings are tentative.",
  day1: [
    { time: "9:00-9:20", title: "Registration and welcome" },
    { time: "9:20-9:35", title: "Inauguration and opening remarks" },
    { time: "9:35-10:35", title: "Industry speaker session and Q&A" },
    { time: "10:35-10:50", title: "Refreshment break" },
    { time: "10:50-12:00", title: "Find Your Co-Founder networking" },
    { time: "12:00-12:20", title: "Team formation and pitch briefing" },
    { time: "12:20-1:00", title: "Lunch" },
    { time: "1:00-1:50", title: "Problem identification and idea development" },
    { time: "1:50-3:30", title: "Team pitch presentations" },
    { time: "3:30-3:50", title: "Jury evaluation and results" },
    { time: "3:50-4:00", title: "Awards, vote of thanks and closing" },
  ],
  day2: [
    { time: "9:00-9:30", title: "Registration and check-in" },
    { time: "9:30-10:00", title: "Inauguration and instructions" },
    {
      time: "10:00-2:45",
      title: "Sprintathon development phase",
      nested: [
        { time: "11:00-11:15", title: "Break" },
        { time: "12:30-1:00", title: "Lunch" },
      ],
    },
    { time: "2:45-4:00", title: "Project evaluation and prize distribution" },
  ],
};

export const JUDGING_DATA: {
  day1: JudgingBar[];
  day2: string[];
} = {
  day1: [
    { criterion: "Innovation and creativity", weight: 25 },
    { criterion: "Problem identification", weight: 20 },
    { criterion: "Feasibility", weight: 20 },
    { criterion: "Potential impact", weight: 20 },
    { criterion: "Presentation", weight: 15 },
  ],
  day2: [
    "Innovation and originality",
    "Technical implementation",
    "Functionality (working prototype and demo)",
    "Problem-solving approach",
    "Feasibility",
    "Presentation",
  ],
};

export const PRIZES_DATA = {
  totalPool: "₹16,000",
  totalLabel: "Total prize pool",
  certificateNote: "Participation certificates for Day 2 participants.",
  day1: [
    { place: "1st Place", amount: "₹3,000" },
    { place: "2nd Place", amount: "₹2,000" },
    { place: "3rd Place", amount: "₹1,000" },
  ],
  day2: [
    { place: "First place", amount: "₹5,000" },
    { place: "Second place", amount: "₹3,000" },
    { place: "Third place", amount: "₹2,000" },
  ],
};

export const PASSES_DATA: PassOption[] = [
  {
    id: "day1",
    name: "Day 1 only",
    price: "₹100",
    subtitle: "Management Summit",
    detail: "Tuesday 22 December 2026",
    buttonLabel: "Register for Day 1",
    urlKey: "day1",
    soldOut: true,
  },
  {
    id: "day2",
    name: "Day 2 only",
    price: "₹150",
    subtitle: "Sprintathon",
    detail: "Wednesday 23 December 2026. 6-hour build sprint.",
    buttonLabel: "Register for Day 2",
    urlKey: "day2",
    soldOut: true,
  },
  {
    id: "full",
    name: "Both days",
    price: "₹200",
    subtitle: "Management Summit and Sprintathon",
    detail: "22 and 23 December 2026",
    badge: "Best value, saves ₹50",
    buttonLabel: "Register for both days",
    urlKey: "full",
    featured: true,
    soldOut: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is MONOLITH?",
    answer:
      "MONOLITH is a two-day festival by IEEE TEMS Sairam Chapter that brings together technology, management, innovation and collaboration. From industry insights and networking to technical challenges and building solutions, MONOLITH offers an opportunity to learn, connect and showcase your skills.",
  },
  {
    question: "Do I have to attend both days?",
    answer:
      "Not necessarily! You can register for Day 1, Day 2, or choose the Full Festival Pass to experience both days at a discounted price.",
  },
  {
    question: "Who can participate in MONOLITH?",
    answer:
      "MONOLITH is open to college students from different institutions, departments and academic backgrounds. Whether you're from a technical or management background, you're welcome to participate!",
  },
  {
    question: "Can I register without a team?",
    answer:
      "Absolutely! You can register individually for Day 1. During the Find Your Co-Founder networking activity, you'll have the opportunity to connect with other participants and form teams for the Team Pitch Challenge.",
  },
  {
    question: "Do I need coding experience to participate?",
    answer:
      "Not for every activity! Day 1 focuses on management, collaboration, problem-solving and pitching ideas. Day 2 focuses on technology and building solutions. Check the respective event requirements before registering.",
  },
  {
    question: "What happens during the Management Summit?",
    answer:
      "Day 1 features an industry speaker session, an interactive networking activity called Find Your Co-Founder, and a Team Pitch Challenge. Participants will identify real-world problems, develop innovative solution concepts and present their ideas to a judging panel.",
  },
  {
    question: "What are the registration fees?",
    answer:
      "We offer three registration options:\n\nDay 1 – Management Summit: ₹100\nDay 2 – Technology Fest: ₹150\nFull Festival Pass – Both Days: ₹200\n\nChoose the pass that best suits your interests and be part of the experience!",
  },
  {
    question: "Will participants receive certificates and prizes?",
    answer:
      "MONOLITH features a total proposed prize pool of ₹16,000 across both days. Participation certificates will be provided for both Day 1 and Day 2 participants. Winners will receive prizes based on their performance in the respective competitions.",
  },
];

export interface PartnerSlot {
  id: string;
  name: string;
  tier: "title" | "aiCredits" | "mentor" | "gold" | "silver" | "partner";
  tierLabel?: string;
  logo?: string;
  /** Show the logo on a white tile (for logos with a light background). */
  logoBackdrop?: boolean;
  /** Optional light-theme logo (e.g. ElevenLabs black mark). */
  logoLight?: string;
  logoAlt?: string;
  logoWidth?: number;
  logoHeight?: number;
  /** When true, show partner name beside the logo (logo has no wordmark). */
  labelWithLogo?: boolean;
  invertInDark?: boolean;
  href?: string;
}

/** Sponsor slots shown above community partners. */
export const SPONSORS: PartnerSlot[] = [
  {
    id: "title-1",
    name: "Notion",
    tier: "title",
    tierLabel: "Title Sponsor",
    logo: "/sponsors/notion.png",
    logoAlt: "Notion, Title Sponsor",
    logoWidth: 468,
    logoHeight: 171,
    invertInDark: true,
  },
  {
    id: "ai-credits-1",
    name: "ElevenLabs",
    tier: "aiCredits",
    tierLabel: "AI Credits Sponsor",
    logo: "/sponsors/elevenlabs-white.svg",
    logoLight: "/sponsors/elevenlabs-black.svg",
    logoAlt: "ElevenLabs",
    logoWidth: 694,
    logoHeight: 90,
    href: "https://elevenlabs.io",
  },
  {
    id: "mentor-1",
    name: "Mentor Campus",
    tier: "mentor",
    tierLabel: "Mentor Partner",
    logo: "/sponsors/mentor-campus.png",
    logoAlt: "Mentor Campus, Mentor Partner",
    logoWidth: 732,
    logoHeight: 646,
    logoBackdrop: true,
  },
];

export const PARTNERS: PartnerSlot[] = [
  { id: "partner-1", name: "Community Partner", tier: "partner" },
  { id: "partner-2", name: "Media Partner", tier: "partner" },
  { id: "partner-3", name: "Tech Partner", tier: "partner" },
  { id: "partner-4", name: "Outreach Partner", tier: "partner" },
];

/** Community partner marks for the LogoLoop marquee. */
export const COMMUNITY_PARTNERS: PartnerSlot[] = [
  {
    id: "cp-sapiens",
    name: "Sapiens Campus",
    tier: "partner",
    logo: "/partners/sapiens-campus.jpg",
    logoAlt: "Sapiens Campus",
    logoWidth: 160,
    logoHeight: 160,
    labelWithLogo: true,
  },
  {
    id: "cp-omega",
    name: "Omega Consortium",
    tier: "partner",
    logo: "/partners/omega-consortium.png",
    logoAlt: "Omega Consortium",
    logoWidth: 320,
    logoHeight: 320,
  },
  {
    id: "cp-ai-geeks",
    name: "AI Geeks",
    tier: "partner",
    logo: "/partners/ai-geeks.png",
    logoAlt: "AI Geeks",
    logoWidth: 400,
    logoHeight: 400,
  },
  { id: "cp-tems", name: "IEEE TEMS Sairam Chapter", tier: "partner" },
];


