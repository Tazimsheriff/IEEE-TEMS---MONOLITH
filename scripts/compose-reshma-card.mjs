import fs from "node:fs";
import sharp from "sharp";

const W = 640;
const H = 900;
const PHOTO_SIZE = 420;

// Landscape original (1024x664): crop around x ~45%, upper third y ~25% so face stays centered cleanly.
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

const frontSvg = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1a1028"/>
      <stop offset="100%" stop-color="#12081c"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" rx="48" fill="url(#bg)"/>
  <circle cx="320" cy="300" r="216" fill="none" stroke="#9867e1" stroke-width="3" opacity="0.7"/>
  <rect x="242" y="556" width="156" height="34" rx="17" fill="#5f279e" fill-opacity="0.35" stroke="#9867e1" stroke-opacity="0.7"/>
  <text x="320" y="579" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="#c9a8f5">WORKSHOP</text>
  <text x="320" y="644" text-anchor="middle" font-family="Arial, sans-serif" font-size="38" font-weight="700" fill="#f8f8ff">Ms. Reshma G.V.S.</text>
  <text x="320" y="688" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" fill="#c9b8e0">AI Developer &amp; Notion Campus Leader</text>
  <text x="320" y="772" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" fill="#958e9d">MONOLITH &#183; Workshop</text>
</svg>`);

await sharp(frontSvg)
  .composite([{ input: roundPhoto, top: 90, left: 110 }])
  .png()
  .toFile("public/speakers/reshma-front.png");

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

const descLines = wrapText(workshopDesc, 36);
const bioLines = wrapText(bioText, 36);

let y = 256;
const descSvg = descLines
  .map((line) => {
    const el = `  <text x="56" y="${y}" font-family="Inter, Arial, sans-serif" font-size="26" fill="#e2daf0">${escapeXml(line)}</text>`;
    y += 35;
    return el;
  })
  .join("\n");

const bioHeaderY = y + 34;
y = bioHeaderY + 38;
const bioSvg = bioLines
  .map((line) => {
    const el = `  <text x="56" y="${y}" font-family="Inter, Arial, sans-serif" font-size="26" fill="#ccc3d3">${escapeXml(line)}</text>`;
    y += 35;
    return el;
  })
  .join("\n");

const backSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="900" viewBox="0 0 640 900" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="640" y2="900" gradientUnits="userSpaceOnUse">
      <stop stop-color="#12081c"/>
      <stop offset="1" stop-color="#1e0f32"/>
    </linearGradient>
  </defs>
  <rect width="640" height="900" rx="48" fill="url(#bg)"/>
  <rect x="56" y="72" width="528" height="4" rx="2" fill="#9867e1"/>
  <text x="56" y="120" font-family="Inter, Arial, sans-serif" font-size="16" letter-spacing="4" fill="#9867e1">WORKSHOP</text>
  <text x="56" y="168" font-family="Inter, Arial, sans-serif" font-size="36" font-weight="700" fill="#f8f8ff">Notion Made Easy</text>

  <text x="56" y="216" font-family="Inter, Arial, sans-serif" font-size="14" letter-spacing="3" fill="#9867e1">ABOUT THE WORKSHOP</text>
${descSvg}

  <text x="56" y="${bioHeaderY}" font-family="Inter, Arial, sans-serif" font-size="14" letter-spacing="3" fill="#9867e1">ABOUT THE SPEAKER</text>
${bioSvg}
</svg>
`;

fs.writeFileSync("public/speakers/reshma-back.svg", backSvg, "utf8");
console.log("wrote public/speakers/reshma-front.png and public/speakers/reshma-back.svg", { finalY: y });
