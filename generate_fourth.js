/**
 * generate_fourth.js
 *
 * Generates /fourth/index.html (and copies assets/ and video/ into fourth/)
 * applying the British Legal Navy & White palette inspired by #1B325C:
 *   - Deep Midnight Navy: #0D1B36 (canvas, navbar, footer, hero scrim)
 *   - Brand Primary Navy: #1B325C (cards, accents, primary CTA text on white)
 *   - Raised Navy Surface: #14264A (elevated cards, dropdowns, modals)
 *   - Mist Navy Hairline:  #264170 (borders & hairline grids)
 *   - Crisp White:         #FFFFFF (headlines, primary CTA fills)
 */
const fs = require('fs');
const path = require('path');

const root = __dirname;
const srcHtmlPath = path.join(root, 'index.html');
const outDir = path.join(root, 'fourth');
const outHtmlPath = path.join(outDir, 'index.html');

fs.mkdirSync(outDir, { recursive: true });

// Copy assets/ and video/ into fourth/ so relative paths resolve identically
for (const sub of ['assets', 'video']) {
  const srcSub = path.join(root, sub);
  const dstSub = path.join(outDir, sub);
  if (fs.existsSync(srcSub)) {
    fs.cpSync(srcSub, dstSub, { recursive: true, force: true });
  }
}

let html = fs.readFileSync(srcHtmlPath, 'utf8');

// Update canonical URL and theme-color
html = html.replace(
  /<link rel="canonical" href="https:\/\/www\.elevancelegal\.co\.uk\/?">/i,
  '<link rel="canonical" href="https://www.elevancelegal.co.uk/fourth/">'
);
html = html.replace(
  /<meta name="theme-color" content="#000000">/i,
  '<meta name="theme-color" content="#0D1B36">'
);

// Replace Tailwind & root dark variables from pure black to Deep Midnight Navy & Slate Navy
html = html.replace(
  /--color-canvas:#000;--color-raised:#0c0c0c;--color-fg:#fff;--color-fg-2:#bdbdbd;--color-fg-3:#8c8c8c;--color-line:#2a2a2a;/g,
  '--color-canvas:#0D1B36;--color-raised:#14264A;--color-fg:#FFFFFF;--color-fg-2:#CBD5E1;--color-fg-3:#94A3B8;--color-line:#264170;'
);

// Replace inline hardcoded black backgrounds/scrims with Deep Midnight Navy (#0D1B36 / #1B325C)
html = html
  .replace(/background-color:\s*#000000\s*!important;/g, 'background-color: #0D1B36 !important;')
  .replace(/background:\s*#000000\s*!important;/g, 'background: #0D1B36 !important;')
  .replace(/background:\s*rgba\(0,\s*0,\s*0,\s*0\.92\)\s*!important;/g, 'background: rgba(13, 27, 54, 0.94) !important;')
  .replace(/background:\s*rgba\(0,\s*0,\s*0,\s*0\.8\)\s*!important;/g, 'background: rgba(20, 38, 74, 0.88) !important;')
  .replace(/background:\s*rgba\(10,\s*10,\s*10,\s*0\.78\)\s*!important;/g, 'background: rgba(9, 20, 41, 0.92) !important;')
  .replace(/background:\s*rgba\(18,\s*18,\s*18,\s*0\.88\)\s*!important;/g, 'background: rgba(27, 50, 92, 0.94) !important;')
  .replace(/box-shadow:\s*0 30px 80px -15px rgba\(0,\s*0,\s*0,\s*0\.95\)\s*!important;/g, 'box-shadow: 0 30px 80px -15px rgba(7, 15, 32, 0.92) !important;')
  .replace(/#00000080/g, '#0D1B3680')
  .replace(/#000000b3/g, '#0D1B36b3')
  .replace(/#000000d9/g, '#0D1B36d9')
  .replace(/#000000e6/g, '#0D1B36e6')
  .replace(/#0000004d/g, '#0D1B364d')
  .replace(/#000c/g, '#0D1B36cc');

// Inject Navy & White polish stylesheet right before </head>
const navyOverrideCss = `
<style id="fourth-navy-theme">
  :root {
    --color-canvas: #0D1B36 !important;
    --color-raised: #14264A !important;
    --color-brand-navy: #1B325C;
    --color-brand-navy-hover: #243F73;
    --color-fg: #FFFFFF !important;
    --color-fg-2: #CBD5E1 !important;
    --color-fg-3: #94A3B8 !important;
    --color-line: #264170 !important;
  }
  html, body {
    background-color: #0D1B36 !important;
    color: #FFFFFF !important;
  }
  header[data-header], [data-header] {
    background-color: #091429 !important;
    background: rgba(9, 20, 41, 0.96) !important;
    border-bottom-color: rgba(38, 65, 112, 0.85) !important;
  }
  .bg-canvas { background-color: #0D1B36 !important; }
  .bg-raised { background-color: #14264A !important; }
  .border-line, .hairline-grid, .hairline-grid > * { border-color: #264170 !important; }
  /* White primary CTA pills get #1B325C navy text and subtle hover */
  a.bg-fg, button.bg-fg, .bg-fg {
    background-color: #FFFFFF !important;
    color: #1B325C !important;
  }
  a.bg-fg:hover, button.bg-fg:hover, .bg-fg:hover {
    background-color: #F1F5F9 !important;
    color: #0D1B36 !important;
  }
  /* Subtle #1B325C accent on cards & interactive tiles */
  [data-dropdown] > div[style], .site-mobile-drawer {
    background-color: #091429 !important;
    background: #091429 !important;
    border-color: #264170 !important;
  }
  .hairline-grid > div,
  .hairline-grid > a,
  .process-card,
  .regulatory-card {
    background: #091429 !important;
    background-color: rgba(9, 20, 41, 0.94) !important;
    border: 1px solid #264170 !important;
  }
  .hairline-grid > div:hover,
  .hairline-grid > a:hover,
  .process-card:hover,
  .regulatory-card:hover {
    background: #1B325C !important;
    background-color: rgba(27, 50, 92, 0.95) !important;
    border-color: #3B5B94 !important;
  }
  footer {
    background-color: #091429 !important;
    border-top-color: #264170 !important;
  }
  #scroll-to-top {
    background-color: #1B325C !important;
    border-color: #2E4E8C !important;
    color: #FFFFFF !important;
  }
</style>
</head>`;

html = html.replace('</head>', navyOverrideCss);

fs.writeFileSync(outHtmlPath, html, 'utf8');
console.log('Generated', outHtmlPath, '(' + html.length + ' bytes)');
