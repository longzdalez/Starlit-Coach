/* Starlit Coach: "Gold" colours.
   Starlit Coach shares its look with Starlit Living, so this file gives it its own colours
   without touching the shared style files: a warm golden-orange sky, cream glass cards,
   deep navy buttons and icons, and burnt-orange headings. It runs straight after the style
   files load (before the page is drawn) and also recolours anything added later.
   Add ?palette=name to the address to try another palette if more are added. */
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
    // Gold: warm golden-orange background, cream glass cards, deep navy buttons with white text
    gold:  { light: true, darkBtn: true, btn: 226, btnS: 0.55, acc: 8, pop: 340, bg: 38, bgS: 1, bgL: 1, head: 14, headL: 0.5, maxL: 0.42,
             ink: [52, 30, 22], muted: [118, 82, 58], moon: ['#4a5aa0', '#25316a', '#141c42'],
             sky: ['#ffd889', '#ffbe6b', '#ff9d5c'], glowA: 'rgba(255, 120, 70, .45)', glowB: 'rgba(255, 245, 210, .70)', theme: '#ffd889' },
  };
  const P = PALETTES[(new URLSearchParams(location.search).get('palette')) || 'gold'] || PALETTES.gold;
  window.coachPalette = P;
  // The colour families of Starlit Living, and what each becomes in Starlit Coach.
  const made = new Set();                                             // colours this file produced: never shift them again
  function shift(r, g, b, a = 1) {
    if (made.has([r, g, b, a].join(','))) return [r, g, b, a];
    const out = P.light ? light(r, g, b, a) : [...shift1(r, g, b), a]; made.add(out.join(',')); return out;
  }
  // Daylight: light background, white cards, dark ink text, vivid accents.
  function light(r, g, b, a) {
    let [h, s, l] = toHsl(r, g, b);
    if (P.darkBtn && s >= 0.12 && h >= 150 && h < 188) return [...toRgb(P.btn, P.btnS, clamp(0.1 + l * 0.24, 0.1, 0.34)), a];   // buttons and glows go dark
    if (s < 0.12) {                                                   // neutrals
      if (l > 0.5) return [r, g, b, a];                                // white highlights and white button text stay
      return a < 1 ? [20, 30, 70, +(a * 0.35).toFixed(3)] : [...P.ink, a];   // softer shadows; black text -> ink
    }
    if (l < 0.45) {                                                   // the dark night colours
      if (a < 1) return [...toRgb(P.bg, 0.6, 0.985), +Math.min(0.9, a + 0.3).toFixed(3)];   // dark glass -> white frosted glass
      return [...P.ink, a];                                           // dark text on buttons -> ink
    }
    if (l > 0.86) return [...P.ink, a];                               // light text -> dark ink
    if (l > 0.74 && s < 0.6) return [...P.muted, a];                  // soft light text -> grey-blue
    const [R, G, B] = shift1(r, g, b);                                // vivid colours: same families as before,
    let [h2, s2, l2] = toHsl(R, G, B);                                // made a little deeper so they read on white
    return [...toRgb(h2, Math.min(1, s2 * 1.1), Math.min(l2, P.maxL)), a];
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
    :root { --bg1: ${P.sky[0]}; --bg2: ${P.sky[1]}; }
    #bg { background:
      radial-gradient(ellipse 85% 45% at 50% 108%, ${P.glowA}, transparent 70%),
      radial-gradient(ellipse 60% 40% at 85% 12%, ${P.glowB}, transparent 70%),
      radial-gradient(ellipse 80% 50% at 30% 35%, rgba(255, 255, 255, ${P.light ? .22 : .08}), transparent 70%),
      linear-gradient(180deg, ${P.sky[0]}, ${P.sky[1]} 55%, ${P.sky[2]}) !important; }
  `;
  if (P.light) extra.textContent += `
    body { color: rgb(${P.ink}); }
    .card, #sheet, .popup-box { box-shadow: 0 10px 30px rgba(40, 60, 120, .12), 0 1px 0 rgba(255, 255, 255, .9) inset !important; }
    header, #nav { background: rgba(255, 232, 190, .72) !important; backdrop-filter: blur(14px); border-color: rgba(120, 70, 30, .12) !important; }
    #homeGold stop, #gearGold stop { stop-color: #25316a; }
    #homeBtn path[fill="#ffe7b8"], #settingsBtn path[fill="#ffe7b8"] { fill: #25316a; }
    #nav button span:last-child { color: rgb(${P.muted}); }
    #splash .sub, #splash .tap { -webkit-text-fill-color: currentColor; background: none !important; color: rgb(${P.muted}) !important; text-shadow: none !important; opacity: 1 !important; }
    .ring::after { background: radial-gradient(circle at 40% 30%, rgba(255, 255, 255, .95), rgba(255, 244, 225, .9)) !important; box-shadow: inset 0 2px 6px rgba(80, 40, 10, .18) !important; }
    h1.brand span, #splash .title { -webkit-text-fill-color: currentColor; background: none !important; color: rgb(${P.ink}) !important; text-shadow: none !important; }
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
