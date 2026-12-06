/**
 * generate_fourth.js  (rebuilt 6 Dec 2026)
 *
 * /fourth/ is the SAME site as /third/ (the 23 Nov 2026 version: Google map, four legal pages,
 * enquiry wizard) in a Navy & White palette. It is generated from third/ so the two never drift:
 * run `node generate_fourth.js` after any change to third/.
 *
 *   Deep Midnight Navy #0D1B36 (canvas, hero scrim, canvas gradients)
 *   Raised Navy        #14264A (raised surfaces)
 *   Brand Navy         #1B325C (cards on hover, accents, CTA text on white)
 *   Mist Navy hairline #264170 (borders, hairline grids)
 *   Footer / header    #091429
 *   White stays white; text colours are exactly those of /third/.
 */
const fs = require('fs');
const path = require('path');
const root = __dirname;
const srcDir = path.join(root, 'third');
const outDir = path.join(root, 'fourth');
fs.mkdirSync(outDir, { recursive: true });
for (const sub of ['assets', 'video']) {
  const a = path.join(srcDir, sub), b = path.join(outDir, sub);
  if (fs.existsSync(a)) fs.cpSync(a, b, { recursive: true, force: true });
}

const OVERRIDE = `
<style id="fourth-navy-theme">
  :root { --color-canvas: #0D1B36 !important; --color-raised: #14264A !important; --color-line: #264170 !important; --color-brand-navy: #1B325C; }
  html, body { background-color: #0D1B36 !important; }
  header[data-header], [data-header] { background-color: #091429 !important; background: rgba(9, 20, 41, 0.96) !important; border-bottom-color: rgba(38, 65, 112, 0.85) !important; }
  .bg-canvas { background-color: #0D1B36 !important; }
  .bg-raised { background-color: #14264A !important; }
  .border-line, .hairline-grid, .hairline-grid > * { border-color: #264170 !important; }
  a.bg-fg, button.bg-fg, .bg-fg { background-color: #FFFFFF !important; color: #1B325C !important; }
  a.bg-fg:hover, button.bg-fg:hover, .bg-fg:hover { background-color: #F1F5F9 !important; color: #0D1B36 !important; }
  [data-dropdown] > div[style], .site-mobile-drawer { background-color: #091429 !important; background: #091429 !important; border-color: #264170 !important; }
  .hairline-grid > div, .hairline-grid > a, .process-card, .regulatory-card { background: #091429 !important; background-color: rgba(9, 20, 41, 0.94) !important; border: 1px solid #264170 !important; }
  .hairline-grid > div:hover, .hairline-grid > a:hover, .process-card:hover, .regulatory-card:hover { background: #1B325C !important; background-color: rgba(27, 50, 92, 0.95) !important; border-color: #3B5B94 !important; }
  footer { background-color: #091429 !important; border-top-color: #264170 !important; }
  #scroll-to-top { background-color: #1B325C !important; border-color: #2E4E8C !important; color: #FFFFFF !important; }
  select option { background-color: #0D1B36 !important; color: #FFFFFF !important; }
</style>
</head>`;

function theme(html, file) {
  const rep = (re, to) => { html = html.replace(re, to); };
  // canonical, social and structured-data addresses move to /fourth/
  html = html.split('https://www.elevancelegal.co.uk/third/').join('https://www.elevancelegal.co.uk/fourth/');
  html = html.split('elevancelegal.co.uk/third').join('elevancelegal.co.uk/fourth');
  rep(/<meta name="theme-color" content="#000000">/i, '<meta name="theme-color" content="#0D1B36">');
  // design tokens: black surfaces become navy (text tokens are left exactly as in /third/)
  rep(/--color-canvas:#000;--color-raised:#0c0c0c;/g, '--color-canvas:#0D1B36;--color-raised:#14264A;');
  rep(/--color-line:#2a2a2a/g, '--color-line:#264170');
  // inline hard-coded black surfaces
  rep(/background-color:\s*#000000\s*!important;/g, 'background-color: #0D1B36 !important;');
  rep(/background:\s*#000000\s*!important;/g, 'background: #0D1B36 !important;');
  rep(/background:\s*rgba\(0,\s*0,\s*0,\s*0\.92\)\s*!important;/g, 'background: rgba(13, 27, 54, 0.94) !important;');
  rep(/background:\s*rgba\(0,\s*0,\s*0,\s*0\.8\)\s*!important;/g, 'background: rgba(20, 38, 74, 0.88) !important;');
  rep(/background:\s*rgba\(10,\s*10,\s*10,\s*0\.78\)\s*!important;/g, 'background: rgba(9, 20, 41, 0.92) !important;');
  rep(/background:\s*rgba\(18,\s*18,\s*18,\s*0\.88\)\s*!important;/g, 'background: rgba(27, 50, 92, 0.94) !important;');
  rep(/rgba\(35,\s*35,\s*35,\s*0\.95\)/g, 'rgba(27, 50, 92, 0.95)');
  rep(/box-shadow:\s*0 30px 80px -15px rgba\(0,\s*0,\s*0,\s*0\.95\)\s*!important;/g, 'box-shadow: 0 30px 80px -15px rgba(7, 15, 32, 0.92) !important;');
  // Tailwind opacity variants of the canvas colour and gradient stops
  const hexMap = { '#00000080': '#0D1B3680', '#000000b3': '#0D1B36b3', '#000000d9': '#0D1B36d9', '#000000e6': '#0D1B36e6', '#0000004d': '#0D1B364d', '#000c': '#0D1B36cc', '#00000073': '#0D1B3673' };
  Object.keys(hexMap).forEach((k) => { html = html.split(k).join(hexMap[k]); });
  // greys used for surfaces and lines
  html = html.split('#0c0c0c').join('#14264A').split('#121212').join('#14264A').split('#1a1a1a').join('#1B325C').split('#2a2a2a').join('#264170');
  // the animated wave canvas fades its edges to the canvas colour
  rep(/addColorStop\((\d*\.?\d+),\s*"#000"\)/g, 'addColorStop($1,"#0D1B36")');
  rep(/addColorStop\((\d*\.?\d+),\s*"rgba\(0,0,0,0\)"\)/g, 'addColorStop($1,"rgba(13,27,54,0)")');
  rep(/rgba\(0,0,0,0\.95\)/g, 'rgba(13,27,54,0.95)');
  rep(/rgba\(0,0,0,0\.85\)/g, 'rgba(13,27,54,0.85)');
  html = html.replace('</head>', OVERRIDE);
  return html;
}

const pages = ['index.html', 'privacy-notice.html', 'terms-of-business.html', 'complaints-procedure.html', 'regulatory-information.html'];
for (const p of pages) {
  const src = path.join(srcDir, p);
  if (!fs.existsSync(src)) { console.log('missing', p); continue; }
  const out = theme(fs.readFileSync(src, 'utf8'), p);
  fs.writeFileSync(path.join(outDir, p), out, 'utf8');
  console.log('fourth/' + p, out.length, 'bytes');
}