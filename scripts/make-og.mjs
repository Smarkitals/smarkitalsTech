// Generates the default 1200×630 share image with the approved reverse wordmark.
// Run:  npm run og
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

mkdirSync('public/og', { recursive: true });
const grid = `<g stroke="rgba(169,193,245,0.08)">${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="630"/>`).join('')}${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 80}" x2="1200" y2="${i * 80}"/>`).join('')}</g>`;
const node = (x, y, w, h, label, core) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="14" fill="${core ? '#2d55a8' : 'rgba(255,255,255,0.05)'}" stroke="${core ? '#4a7be0' : 'rgba(169,193,245,0.35)'}"/><circle cx="20" cy="22" r="5" fill="${core ? '#f4c303' : '#a9c1f5'}"/><text x="34" y="28" font-family="Helvetica, Arial, sans-serif" font-size="17" font-weight="700" fill="#f3f5f9">${label}</text></g>`;
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#061f30"/>${grid}
  <circle cx="1000" cy="300" r="300" fill="rgba(45,85,168,0.25)"/>
  <g stroke="rgba(169,193,245,0.5)" stroke-width="2" fill="none">
    <path d="M900 205 C 930 205, 920 290, 950 300"/><path d="M900 395 C 930 395, 920 330, 950 320"/><path d="M1090 310 L 1120 310"/>
  </g>
  ${node(760, 180, 140, 50, 'Orders')}${node(760, 370, 140, 50, 'Inventory')}${node(950, 280, 140, 60, 'ERP', true)}
  <text x="80" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="#f3f5f9">Smarter systems,</text>
  <text x="80" y="400" font-family="Georgia, 'Times New Roman', serif" font-size="58" font-style="italic" fill="#a9c1f5">better margins.</text>
  <text x="80" y="530" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#b9c6d6">Automation · ERP · Business intelligence · Merceton</text>
</svg>`;
const logo = await sharp('public/brand/smarkitals-technologies-reverse.png').resize({ height: 96 }).toBuffer();
await sharp(Buffer.from(og)).composite([{ input: logo, left: 80, top: 80 }]).png().toFile('public/og/default.png');
console.log('Share image written: public/og/default.png');
