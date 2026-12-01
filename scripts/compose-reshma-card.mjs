import fs from "node:fs";
import sharp from "sharp";

const W = 640;
const H = 900;
const PHOTO_SIZE = 420;

const THEMES = {
  dark: {
    outFront: "public/speakers/reshma-front.png",
    outBack: "public/speakers/reshma-back.svg",
    bgTop: "#0d1a2a",
    bgBottom: "#08121f",
    accent: "#7dd3fc",
    badgeFill: "rgba(14, 116, 144, 0.35)",
    badgeText: "#e0f2fe",
    name: "#ffffff",
    role: "#e0f2fe",
    mute: "#b6d4ea",
    body: "#e2f0fa",
    bodySoft: "#cfe3f2",
  },
  light: {
    outFront: "public/speakers/reshma-front-light.png",
    outBack: "public/speakers/reshma-back-light.svg",
    bgTop: "#f3f9fd",
    bgBottom: "#e5f2fb",
    accent: "#00629b",
    badgeFill: "rgba(0, 98, 155, 0.12)",
    badgeText: "#00629b",
    name: "#0b1f33",
    role: "#1e3a54",
    mute: "#355872",
    body: "#1e3a54",
    bodySoft: "#355872",
  },
};

const srcMeta = await sharp("public/speakers/reshma-g-v-s.jpg").metadata();
const srcW = srcMeta.width ?? 1024;
const srcH = srcMeta.height ?? 664;
const cropSize = Math.min(srcW, srcH, 540);
const centerX = Math.round(srcW * 0.45);
const centerY = Math.round(srcH * 0.36);
const cropLeft = Math.max(0, Math.min(srcW - cropSize, centerX - Math.round(cropSize / 2)));
const cropTop = Math.max(0, Math.min(srcH - cropSize, centerY - Math.round(cropSize / 2)));

const photoBuf = await sharp("public/speakers/reshma-g-v-s.jpg")
  .extract({ left: cropLeft, top: cropTop, width: cropSize, height: cropSize })
  .resize(PHOTO_SIZE, PHOTO_SIZE, { fit: "cover" })
  .png()
  .toBuffer();

const circle = Buffer.from(
  `<svg width="${PHOTO_SIZE}" height="${PHOTO_SIZE}"><circle cx="${PHOTO_SIZE / 2}" cy="${PHOTO_SIZE / 2}" r="${PHOTO_SIZE / 2}" fill="white"/></svg>`,
);

const roundPhoto = await sharp(photoBuf)
  .composite([{ input: circle, blend: "dest-in" }])
  .png()
  .toBuffer();

function wrapText(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const workshopDesc =
  "A beginner-friendly workshop on using Notion to organize your academic, personal and professional life: dashboards, tasks, templates, databases, Notion AI and productivity hacks.";

const bioText =
  "AI Developer and Notion Campus Leader with experience in Agentic AI workflows and product development. She has led student communities and organized workshops promoting productivity through Notion.";

for (const theme of Object.values(THEMES)) {
  const frontSvg = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${theme.bgTop}"/>
      <stop offset="100%" stop-color="${theme.bgBottom}"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" rx="48" fill="url(#bg)"/>
  <circle cx="320" cy="290" r="218" fill="none" stroke="${theme.accent}" stroke-width="5" opacity="0.95"/>
  <rect x="228" y="546" width="184" height="38" rx="19" fill="${theme.badgeFill}" stroke="${theme.accent}" stroke-opacity="0.85"/>
  <text x="320" y="572" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="3" fill="${theme.badgeText}">WORKSHOP</text>
  <text x="320" y="640" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="700" fill="${theme.name}">Ms. Reshma G.V.S.</text>
  <text x="320" y="686" text-anchor="middle" font-family="Arial, sans-serif" font-size="23" font-weight="600" fill="${theme.role}">AI Developer &amp; Notion Campus Leader</text>
  <text x="320" y="770" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="600" fill="${theme.mute}">MONOLITH · Workshop</text>
</svg>`);

  await sharp(frontSvg)
    .composite([{ input: roundPhoto, top: 80, left: 110 }])
    .png()
    .toFile(theme.outFront);

  const descLines = wrapText(workshopDesc, 34);
  const bioLines = wrapText(bioText, 34);

  let y = 262;
  const descSvg = descLines
    .map((line) => {
      const el = `  <text x="56" y="${y}" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="500" fill="${theme.body}">${escapeXml(line)}</text>`;
      y += 38;
      return el;
    })
    .join("\n");

  const bioHeaderY = y + 40;
  y = bioHeaderY + 42;
  const bioSvg = bioLines
    .map((line) => {
      const el = `  <text x="56" y="${y}" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="500" fill="${theme.bodySoft}">${escapeXml(line)}</text>`;
      y += 38;
      return el;
    })
    .join("\n");

  const backSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="900" viewBox="0 0 640 900" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="640" y2="900" gradientUnits="userSpaceOnUse">
      <stop stop-color="${theme.bgBottom}"/>
      <stop offset="1" stop-color="${theme.bgTop}"/>
    </linearGradient>
  </defs>
  <rect width="640" height="900" rx="48" fill="url(#bg)"/>
  <rect x="56" y="72" width="528" height="5" rx="2.5" fill="${theme.accent}"/>
  <text x="56" y="124" font-family="Inter, Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="4" fill="${theme.accent}">WORKSHOP</text>
  <text x="56" y="176" font-family="Inter, Arial, sans-serif" font-size="40" font-weight="700" fill="${theme.name}">Notion Made Easy</text>

  <text x="56" y="226" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="${theme.accent}">ABOUT THE WORKSHOP</text>
${descSvg}

  <text x="56" y="${bioHeaderY}" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="${theme.accent}">ABOUT THE SPEAKER</text>
${bioSvg}
</svg>
`;

  fs.writeFileSync(theme.outBack, backSvg, "utf8");
  console.log("wrote", theme.outFront, "and", theme.outBack);
}
