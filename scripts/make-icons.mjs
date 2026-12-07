/* Builds every Sparkpath icon from one SVG master. Run: node scripts/make-icons.mjs */
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const INK = "#13242e", ROUTE = "#c8106f";
// The mark from the top bar (a route through a waypoint), on an ink tile. `pad` shrinks it for maskable icons.
const svg = (pad = 0, round = 14) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="${round}" fill="${INK}"/>
  <g transform="translate(${6 + pad} ${6 + pad}) scale(${(52 - 2 * pad) / 26})">
    <path d="M3 21c5 0 4-9 10-9s5-8 10-8" fill="none" stroke="${ROUTE}" stroke-width="3.4" stroke-linecap="round"/>
    <circle cx="13" cy="12" r="3.6" fill="#ffffff"/>
  </g>
</svg>`;

const png = (s, size) => sharp(Buffer.from(s), { density: 384 }).resize(size, size).png().toBuffer();

writeFileSync("src/app/icon.svg", svg());
writeFileSync("src/app/apple-icon.png", await png(svg(4, 0), 180));
writeFileSync("public/icon-192.png", await png(svg(), 192));
writeFileSync("public/icon-512.png", await png(svg(), 512));
writeFileSync("public/icon-maskable-512.png", await png(svg(10, 0), 512));

// favicon.ico with 16, 32 and 48 px PNG images inside.
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map((s) => png(svg(), s)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  head.writeUInt8(s, e); head.writeUInt8(s, e + 1); head.writeUInt8(0, e + 2); head.writeUInt8(0, e + 3);
  head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(imgs[i].length, e + 8); head.writeUInt32LE(offset, e + 12);
  offset += imgs[i].length;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([head, ...imgs]));
console.log("icons written");

// The share image (Open Graph and X), 1200x630.
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${INK}"/>
  <path d="M-40 600c260 0 300-58 600-58s400-80 700-80" fill="none" stroke="${ROUTE}" stroke-width="16" stroke-linecap="round"/>
  <circle cx="560" cy="542" r="20" fill="#ffffff"/>
  <g transform="translate(80 92)">
    <rect width="72" height="72" rx="16" fill="#ffffff" opacity=".08"/>
    <g transform="translate(8 8) scale(2.15)">
      <path d="M3 21c5 0 4-9 10-9s5-8 10-8" fill="none" stroke="${ROUTE}" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="13" cy="12" r="3.6" fill="#ffffff"/>
    </g>
    <text x="96" y="52" font-family="Helvetica Neue, Arial, sans-serif" font-size="44" font-weight="700" fill="#ffffff">Sparkpath</text>
  </g>
  <text x="80" y="420" font-family="Helvetica Neue, Arial, sans-serif" font-size="68" font-weight="800" fill="#ffffff">Learn to use AI by using it.</text>
  <text x="80" y="490" font-family="Helvetica Neue, Arial, sans-serif" font-size="32" fill="#c9d3ea">522 hands-on lessons, live labs and a game studio.</text>
</svg>`;
writeFileSync("src/app/opengraph-image.png", await sharp(Buffer.from(og)).png().toBuffer());
writeFileSync("src/app/opengraph-image.alt.txt", "Sparkpath: learn to use AI by using it. Hands-on lessons, live labs and a game studio.");
console.log("share image written");
