// Generates SVG placeholder frames for hero and about sections.
// Run: node scripts/generate-placeholders.mjs
// These are temporary — replace with real frames extracted by extract-frames.mjs

import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const sections = ['hero', 'about'];
const TOTAL_FRAMES = 15;
const BASE = new URL('../public/assets/frames/', import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1');

const labels = {
  hero: 'HERO',
  about: 'SOBRE',
};

for (const section of sections) {
  const dir = join(BASE, section);
  mkdirSync(dir, { recursive: true });

  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const padded = String(i).padStart(2, '0');
    const progress = Math.round(((i - 1) / (TOTAL_FRAMES - 1)) * 100);

    // SVG as a data image — browsers load it fine as .jpg placeholder
    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0A0A0A"/>
      <stop offset="100%" style="stop-color:#1A1008"/>
    </linearGradient>
  </defs>
  <rect width="1920" height="1080" fill="url(#g)"/>

  <!-- Gold border -->
  <rect x="40" y="40" width="1840" height="1000" fill="none" stroke="#C9A227" stroke-width="1.5" opacity="0.3"/>

  <!-- Section label -->
  <text x="960" y="380" font-family="Georgia,serif" font-size="14" fill="#C9A227" opacity="0.6"
        text-anchor="middle" letter-spacing="8">BARBEARIA BIEL — SECÇÃO ${labels[section]}</text>

  <!-- Frame indicator -->
  <text x="960" y="480" font-family="Georgia,serif" font-size="96" fill="#F5F5F5" opacity="0.12"
        text-anchor="middle" font-weight="bold">${padded}</text>

  <!-- Main placeholder text -->
  <text x="960" y="520" font-family="Georgia,serif" font-size="18" fill="#C9A227" opacity="0.5"
        text-anchor="middle">[ PLACEHOLDER — FRAME ${padded} DE 15 ]</text>

  <!-- Progress bar -->
  <rect x="360" y="580" width="1200" height="2" fill="#C9A227" opacity="0.1"/>
  <rect x="360" y="580" width="${Math.round(1200 * progress / 100)}" height="2" fill="#C9A227" opacity="0.5"/>

  <!-- Progress label -->
  <text x="960" y="620" font-family="Arial,sans-serif" font-size="11" fill="#F5F5F5" opacity="0.3"
        text-anchor="middle">${progress}% DA SEQUÊNCIA</text>

  <!-- Instruction -->
  <text x="960" y="700" font-family="Arial,sans-serif" font-size="12" fill="#F5F5F5" opacity="0.25"
        text-anchor="middle">Substituir executando: npm run extract-frames</text>
  <text x="960" y="722" font-family="Arial,sans-serif" font-size="12" fill="#F5F5F5" opacity="0.25"
        text-anchor="middle">Colocar source.mp4 em public/assets/videos/${section}/</text>
</svg>`;

    // Write as .jpg — the scroll-scrubber will load via Image() which tolerates SVG regardless of extension
    writeFileSync(join(dir, `frame-${padded}.jpg`), svg, 'utf8');
  }
  console.log(`Generated ${TOTAL_FRAMES} placeholder frames → public/assets/frames/${section}/`);
}

console.log('\nDone. Replace with real frames by running: npm run extract-frames');
