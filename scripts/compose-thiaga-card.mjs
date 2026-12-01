import fs from "node:fs";
import sharp from "sharp";

const W = 640;
const H = 900;
const size = 420;

const THEMES = {
  dark: {
    outFront: "public/speakers/thiaga-front.png",
    outBack: "public/speakers/thiaga-back.svg",
    bgTop: "#0d1a2a",
    bgBottom: "#08121f",
    accent: "#7dd3fc",
    accentSoft: "#bae6fd",
    name: "#ffffff",
    role: "#e0f2fe",
    mute: "#b6d4ea",
    body: "#d7ebf7",
  },
  light: {
    outFront: "public/speakers/thiaga-front-light.png",
    outBack: "public/speakers/thiaga-back-light.svg",
    bgTop: "#f3f9fd",
    bgBottom: "#e5f2fb",
    accent: "#00629b",
    accentSoft: "#0b5cab",
    name: "#0b1f33",
    role: "#1e3a54",
    mute: "#355872",
    body: "#243b53",
  },
};

const photoBuf = await sharp("public/speakers/thiaga.png")
  .resize(size, size, { fit: "cover", position: "centre" })
  .png()
  .toBuffer();

const circle = Buffer.from(
  `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="white"/></svg>`,
);

const roundPhoto = await sharp(photoBuf)
  .composite([{ input: circle, blend: "dest-in" }])
  .png()
  .toBuffer();

for (const theme of Object.values(THEMES)) {
  const cardSvg = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${theme.bgTop}"/>
      <stop offset="100%" stop-color="${theme.bgBottom}"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" rx="48" fill="url(#bg)"/>
  <circle cx="320" cy="300" r="218" fill="none" stroke="${theme.accent}" stroke-width="5" opacity="0.95"/>
  <text x="320" y="612" text-anchor="middle" font-family="Arial, sans-serif" font-size="46" font-weight="700" fill="${theme.name}">Mr. Thiyaga B</text>
  <text x="320" y="660" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="600" fill="${theme.role}">AVP of CaratLane (A TATA Product)</text>
  <text x="320" y="734" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="3.5" fill="${theme.accent}">FEATURED SPEAKER</text>
  <text x="320" y="772" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="600" fill="${theme.mute}">MONOLITH · Day 1</text>
</svg>`);

  await sharp(cardSvg)
    .composite([{ input: roundPhoto, top: 90, left: 110 }])
    .png()
    .toFile(theme.outFront);

  const backSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="900" viewBox="0 0 640 900" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="640" y2="900" gradientUnits="userSpaceOnUse">
      <stop stop-color="${theme.bgBottom}"/>
      <stop offset="1" stop-color="${theme.bgTop}"/>
    </linearGradient>
  </defs>
  <rect width="640" height="900" rx="48" fill="url(#bg)"/>
  <rect x="56" y="72" width="528" height="5" rx="2.5" fill="${theme.accent}"/>
  <text x="320" y="142" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="4" fill="${theme.accent}">SPEAKER PASS</text>
  <text x="320" y="214" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="42" font-weight="700" fill="${theme.name}">Mr. Thiyaga B</text>
  <text x="320" y="268" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="600" fill="${theme.role}">Industry Speaker · Day 1</text>

  <text x="80" y="360" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="${theme.accent}">ROLE</text>
  <text x="80" y="404" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="700" fill="${theme.name}">AVP</text>

  <text x="80" y="474" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="${theme.accent}">COMPANY</text>
  <text x="80" y="518" font-family="Inter, Arial, sans-serif" font-size="28" font-weight="700" fill="${theme.name}">CaratLane</text>
  <text x="80" y="556" font-family="Inter, Arial, sans-serif" font-size="20" font-weight="600" fill="${theme.mute}">A TATA Product</text>

  <text x="80" y="630" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="${theme.accent}">ABOUT</text>
  <text x="80" y="678" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="500" fill="${theme.body}">Bridging engineering, product, and</text>
  <text x="80" y="712" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="500" fill="${theme.body}">management. At MONOLITH he shares</text>
  <text x="80" y="746" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="500" fill="${theme.body}">lessons on leadership, student projects</text>
  <text x="80" y="780" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="500" fill="${theme.body}">to startups, and engineers as</text>
  <text x="80" y="814" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="500" fill="${theme.body}">decision-makers.</text>
</svg>
`;

  fs.writeFileSync(theme.outBack, backSvg, "utf8");
  console.log("wrote", theme.outFront, "and", theme.outBack);
}
