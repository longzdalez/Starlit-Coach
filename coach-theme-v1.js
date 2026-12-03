/* Starlit Coach: "Emerald and Gold" colours.
   Starlit Coach shares its look with Starlit Living, so this file gives it its own colours
   without touching the shared style files: a deep, bright emerald-green night sky and cards,
   gold lining round the cards, tabs and boxes, and orange-gold buttons that contrast with the
   green. It runs straight after the style files load (before the page is drawn) and also
   recolours anything added later. To add another palette, copy the one in PALETTES and open
   the app with ?palette=name. */
(() => {
  'use strict';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function toHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    if (!d) return [0, 0, l];
    const s = d / (1 - Math.abs(2 * l - 1));
    const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [(h * 60 + 360) % 360, s, l];
  }
  function toRgb(h, s, l) {
    const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
    const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [r, g, b].map(v => Math.round((v + m) * 255));
  }
  const PALETTES = {
    // Bright emerald green, gold lining, orange-gold buttons
    emerald: { goldLine: true, cardTop: 'rgba(7, 60, 66, .90)', cardBot: 'rgba(2, 28, 36, .94)', text: '#ffffff', muted: '#e3f2ee', btn: 27, btnL: 1.0, acc: 44, pop: 44, bg: 155, bgS: 1.35, bgL: 1.0, head: 44, headL: 1.0,
               moon: ['#fff1c9', '#ffc247', '#ff8a2a'], sky: ['#04382b', '#0a6a4e', '#0e8a63'],
               glowA: 'rgba(255, 200, 80, .24)', glowB: 'rgba(70, 235, 160, .32)', glowC: 'rgba(60, 200, 210, .20)', theme: '#05392c' },
  };
  const P = PALETTES[(new URLSearchParams(location.search).get('palette')) || 'emerald'] || PALETTES.emerald;
  window.coachPalette = P;
  // The colour families of Starlit Living, and what each becomes in Starlit Coach.
  const made = new Set();                                             // colours this file produced: never shift them again
  function shift(r, g, b, a = 1) {
    if (made.has([r, g, b, a].join(','))) return [r, g, b, a];
    const out = [...shift1(r, g, b), a];
    made.add(out.join(',')); return out;
  }
  function shift1(r, g, b) {
    let [h, s, l] = toHsl(r, g, b);
    if (s < 0.12) return [r, g, b];                                   // whites, greys, blacks stay
    if (h >= 150 && h < 188) { h = P.btn; s = clamp(s * 1.05, 0, 1); l = clamp(l * P.btnL, 0, 0.92); }  // aurora teal -> main buttons and glow
    else if (h >= 188 && h < 215) { h = P.acc; s = clamp(s * 1.1, 0, 1); }                               // sky blue -> second accent
    else if (h >= 255 && h < 315 && l >= 0.55) { h = P.pop; }                                             // bright violet -> pop colour
    else if (h >= 215 && h < 315) { h = P.bg; s = clamp(s * P.bgS, 0, 1); l = clamp(l * P.bgL, 0, 0.6); } // night violet -> background
    else if (h >= 315 || h < 8) { h = P.head; s = clamp(s * 1.25 + 0.05, 0, 1); l = clamp(l * P.headL, 0, 0.95); } // rose pink -> headings
    else return [r, g, b];                                            // reds, greens and yellows stay
    return toRgb(h, s, l);
  }
  const hex = n => n.toString(16).padStart(2, '0');
  const RE = /#([0-9a-f]{6}|[0-9a-f]{3})\b|rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(,\s*[\d.]+\s*)?\)/gi;
  function recolour(text) {
    if (!text || !/#|rgb/i.test(text)) return text;
    return text.replace(RE, (all, hx, r, g, b, a) => {
      if (hx) {
        const full = hx.length === 3 ? hx.split('').map(c => c + c).join('') : hx;
        const [R, G, B] = shift(...[0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16)));
        return '#' + hex(R) + hex(G) + hex(B);
      }
      const al = a ? parseFloat(a.replace(',', '')) : 1;
      const [R, G, B, A] = shift(+r, +g, +b, al);
      return a || A !== 1 ? `rgba(${R}, ${G}, ${B}, ${A})` : `rgb(${R}, ${G}, ${B})`;
    });
  }
  window.coachRecolour = recolour;
  // Sparkles and glows drawn on canvases
  const C2 = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (C2) {
    ['fillStyle', 'strokeStyle', 'shadowColor'].forEach(k => {
      const d = Object.getOwnPropertyDescriptor(C2, k);
      if (d && d.set) Object.defineProperty(C2, k, { ...d, set(v) { d.set.call(this, typeof v === 'string' ? recolour(v) : v); } });
    });
    const G = window.CanvasGradient && CanvasGradient.prototype, add = G && G.addColorStop;
    if (add) G.addColorStop = function (o, c) { return add.call(this, o, recolour(c)); };
  }

  function fixRules(rules) {
    for (const rule of rules) {
      if (rule.cssRules) fixRules(rule.cssRules);           // @media and similar
      const st = rule.style; if (!st) continue;
      for (let i = 0; i < st.length; i++) {
        const p = st[i], v = st.getPropertyValue(p), nv = recolour(v);
        if (nv !== v) st.setProperty(p, nv, st.getPropertyPriority(p));
      }
    }
  }
  const done = new WeakSet();
  function fixSheets() {
    for (const sh of document.styleSheets) {
      if (done.has(sh)) continue;
      try { fixRules(sh.cssRules); done.add(sh); } catch (e) { /* other websites' style files (fonts) can't be read */ }
    }
  }
  const LOGO = /(^|\/)logo\.svg$/;
  const LOGO_SVG = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <defs>
    <linearGradient id="moon" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${P.moon[0]}"/>
      <stop offset=".45" stop-color="${P.moon[1]}"/>
      <stop offset="1" stop-color="${P.moon[2]}"/>
    </linearGradient>
    <linearGradient id="star" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#ffd98a"/>
    </linearGradient>
    <mask id="cut">
      <rect width="100" height="100" fill="#fff"/>
      <circle cx="63" cy="38" r="31" fill="#000"/>
    </mask>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.2" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <g filter="url(#glow)">
    <circle cx="48" cy="54" r="38" fill="url(#moon)" mask="url(#cut)"/>
    <path d="M66 46 l3.2 8.6 8.6 3.2 -8.6 3.2 -3.2 8.6 -3.2 -8.6 -8.6 -3.2 8.6 -3.2z" fill="url(#star)"/>
    <path d="M82 22 l1.8 4.6 4.6 1.8 -4.6 1.8 -1.8 4.6 -1.8 -4.6 -4.6 -1.8 4.6 -1.8z" fill="url(#star)"/>
    <circle cx="74" cy="10" r="1.6" fill="#fff"/>
    <circle cx="92" cy="44" r="1.3" fill="#fff"/>
  </g>
</svg>`);
  function fixNode(el) {
    if (el.nodeType !== 1) return;
    if (el.tagName === 'STYLE') { if (!el.__cc) { el.__cc = 1; el.textContent = recolour(el.textContent); } return; }
    const all = [el, ...el.querySelectorAll('[style], img, image')];
    for (const n of all) {
      const s = n.getAttribute && n.getAttribute('style');
      if (s && n.__ccStyle !== s) { const ns = recolour(s); n.__ccStyle = ns; if (ns !== s) n.setAttribute('style', ns); }   // never recolour twice
      const src = n.getAttribute && (n.getAttribute('src') || n.getAttribute('href'));
      if (src && LOGO.test(src)) n.setAttribute(n.hasAttribute('src') ? 'src' : 'href', LOGO_SVG);
    }
  }
  // Extra touches that the colour shift alone can't make.
  const extra = document.createElement('style');
  extra.textContent = `
    :root { --bg1: ${P.sky[0]}; --bg2: ${P.sky[1]};${P.cardTop ? ` --card-top: ${P.cardTop}; --card-bot: ${P.cardBot};` : ''}${P.text ? ` --text: ${P.text}; --muted: ${P.muted};` : ''} }
  `;
  extra.textContent += `
    #bg { background:
      radial-gradient(ellipse 80% 45% at 50% 28%, ${P.glowB}, transparent 70%),
      radial-gradient(ellipse 70% 40% at 90% 10%, ${P.glowA}, transparent 70%),
      radial-gradient(ellipse 70% 40% at 8% 62%, ${P.glowC}, transparent 70%),
      radial-gradient(ellipse 80% 30% at 50% 106%, ${P.glowA}, transparent 70%),
      linear-gradient(180deg, ${P.sky[0]}, ${P.sky[1]} 55%, ${P.sky[2]}) !important; }
  `;
  if (P.goldLine) extra.textContent += `
    /* gold lining: bright gold glow on the top-left edge of each card, fading away, with a faint echo bottom-right */
    .card::before { padding: 1.6px !important; background: linear-gradient(140deg, rgba(255, 238, 170, 1) 0%, rgba(255, 200, 90, .8) 14%, rgba(255, 190, 80, .28) 34%, rgba(255, 190, 80, .06) 52%, transparent 64%, rgba(255, 195, 90, .18) 84%, rgba(255, 210, 110, .55) 100%) !important; }
    .card { box-shadow: 0 1px 0 rgba(255, 235, 170, .22) inset, 0 12px 30px rgba(0, 0, 0, .42), 0 2px 6px rgba(0, 0, 0, .3), -5px -5px 22px -12px rgba(255, 200, 90, .55) !important; }
    /* gold lines round the tabs and the boxes inside the cards */
    .tabs, .seg { border: 1.4px solid rgba(255, 205, 100, .6) !important; background: rgba(0, 12, 18, .55) !important; border-radius: 16px !important; }
    button.tile, .checkin, button.mline, .stat, .month .day, .wday, .scale button:not(.sel) { border: 1px solid rgba(255, 205, 100, .42) !important; }
    button.ghost, .btn.ghost { border: 1px solid rgba(255, 205, 100, .55) !important; color: #ffe6a8 !important; }
    button.tile::before, .checkin::before, button.mline::before, button.ghost::before, .scale button::before, .month .day::before, .wday::before { display: none !important; }
    .chip { border: 1px solid rgba(255, 205, 100, .6) !important; }
    #splash .sub { color: #fff1c4 !important; -webkit-text-fill-color: currentColor; background: none !important; opacity: 1 !important; }
    input, textarea, select { border: 1px solid rgba(255, 205, 100, .4) !important; }
    /* the inner "when" boxes in the mood sheet sit a shade darker than the sheet so the buttons inside stand out */
    .checkin { background: rgba(0, 14, 20, .45) !important; }
    .scale button:not(.sel) { background: rgba(255, 255, 255, .10) !important; color: #fff !important; }
  `;
  document.head.appendChild(extra); extra.__cc = 1; try { done.add(extra.sheet); } catch (e) {}

  fixSheets();
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', P.theme));
  const start = () => {
    fixSheets(); fixNode(document.body);
    new MutationObserver(list => {
      for (const m of list) {
        if (m.type === 'attributes') fixNode(m.target);
        else m.addedNodes.forEach(fixNode);
      }
      fixSheets();
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'src'] });
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
