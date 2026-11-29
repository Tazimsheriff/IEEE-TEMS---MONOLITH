export interface TermsSection {
  heading: string;
  start: number;
  clauses: readonly string[];
}

export interface TermsContent {
  title: string;
  intro: string;
  sections: readonly TermsSection[];
  closingLine: string;
}

export const TERMS_CONTENT: TermsContent = {
  title: "Terms & Conditions",
  intro:
    "MONOLITH · 21-22 December 2026 · organised by IEEE TEMS Sairam Chapter. Please read all of the following before registering.",
  sections: [
    {
      heading: "Registration and Fees",
      start: 1,
      clauses: [
        "MONOLITH is a two-day student technology festival: Day 1 is the Management Summit and Day 2 is the Sprintathon. You may register for one day or both.",
        "Registration is only through the official Google Form linked from the MONOLITH website. It is complete only after the form is submitted and the fee is paid as instructed in the form.",
        "Fees are charged per person, as listed for each pass on the website. Each pass includes what is listed for it on the website.",
        "Fees are non-refundable and non-transferable, except where the event is cancelled by the organisers, in which case the refund process will be communicated to registered participants.",
        "Details given in the registration form must be accurate. Registrations with false or incomplete details may be cancelled without a refund.",
      ],
    },
    {
      heading: "Eligibility and Teams",
      start: 6,
      clauses: [
        "Eligibility is as stated on the MONOLITH website. The Sprintathon is open to all engineering students.",
        "Participants must carry a valid college ID card, which may be checked at entry.",
        "Day 1 pitch teams must have 3-4 members. Day 2 Sprintathon teams must have 2-4 members, and every Sprintathon team must include at least one woman member.",
        "Teams that do not meet the size or composition rules may be asked to change their team or may be disqualified. Team changes after registration need the organisers' approval.",
      ],
    },
    {
      heading: "Day 1: Management Summit",
      start: 10,
      clauses: [
        "Day 1 includes an industry speaker session, a networking activity called the Collaboration Quest, and a team pitch challenge.",
        "Each team pitches for 3-4 minutes, followed by 2 minutes of questions, and must keep to the time limits.",
        "Pitches are judged on the criteria published on the website. Presenting someone else's work as your own will lead to disqualification.",
      ],
    },
    {
      heading: "Day 2: Sprintathon",
      start: 13,
      clauses: [
        "Teams build a working solution to a problem statement during the event. Problem statements and tracks are released as announced on the website.",
        "Participants must bring their own laptops, chargers and other equipment, and are responsible for them.",
        "Any programming language, framework, AI tool or resource may be used, but the solution must be built by the team during the event. Pre-existing projects submitted as new work will be disqualified. Licences of third-party tools and libraries must be respected.",
        "Each team must demonstrate its working solution to the judges at the time and in the manner announced by the organisers.",
      ],
    },
    {
      heading: "Conduct and Fair Play",
      start: 17,
      clauses: [
        "Treat participants, volunteers, speakers, judges and staff with respect. Harassment, discrimination or abusive behaviour will lead to removal from the event without a refund.",
        "Cheating, plagiarism, tampering with others' work or misrepresentation will lead to disqualification.",
        "Follow the college's rules and the instructions of the organisers and volunteers. Participants are responsible for any damage they cause to property.",
      ],
    },
    {
      heading: "Prizes and Certificates",
      start: 20,
      clauses: [
        "Prizes and certificates are as announced on the website and are subject to attendance, participation and compliance with these terms.",
        "Winners are decided by the judges, and the judges' decisions are final.",
      ],
    },
    {
      heading: "Photos, Media and Data",
      start: 22,
      clauses: [
        "Photos and videos will be taken during the event. By taking part, you allow the organisers to use them for event reports, social media and promotion.",
        "Personal details collected through the registration form are used only for event administration, communication, certificates and prize distribution, and are not sold.",
        "Participants keep ownership of their ideas and projects, and allow the organisers to showcase project names, descriptions and demos, with credit, for event promotion.",
      ],
    },
    {
      heading: "Liability and Safety",
      start: 25,
      clauses: [
        "Participants take part at their own risk and are responsible for their belongings, devices and health. To the extent permitted, the organisers are not liable for loss, theft, damage or injury.",
      ],
    },
    {
      heading: "Changes and Cancellation",
      start: 26,
      clauses: [
        "The schedule, venue, timings, format, tracks, team limits, prizes and judging may change for operational reasons. Changes will be announced on the website or to registered participants.",
        "The organisers may postpone or cancel the event for reasons beyond their control. Refunds, if any, follow the refund clause above.",
        "The organisers may update these terms. The version shown at the time of registration applies unless an update is announced.",
      ],
    },
  ],
  closingLine: "Decisions Subject to event organizers",
};
