/* Starlit Coach: "Sunrise" colours.
   Starlit Coach shares its look with Starlit Living, so this file gives it its own colours
   without touching the shared style files: a deep midnight-blue sky with warm gold,
   flame orange and coral, like the first light of a sunrise. It runs straight after the
   style files load (before the page is drawn), and also recolours anything added later. */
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
  // The colour families of Starlit Living, and what each becomes in Starlit Coach.
  const made = new Set();                                             // colours this file produced: never shift them again
  function shift(r, g, b) {
    if (made.has(r + ',' + g + ',' + b)) return [r, g, b];
    const out = shift1(r, g, b); made.add(out.join(',')); return out;
  }
  function shift1(r, g, b) {
    let [h, s, l] = toHsl(r, g, b);
    if (s < 0.12) return [r, g, b];                                   // whites, greys, blacks stay
    if (h >= 150 && h < 188) { h = 20; s = clamp(s * 1.05, 0, 1); l = clamp(l * 1.02, 0, 0.92); }        // aurora teal -> flame orange
    else if (h >= 188 && h < 215) { h = 44; s = clamp(s * 1.1, 0, 1); }                                   // sky blue -> sunshine gold
    else if (h >= 255 && h < 315 && l >= 0.55) { h = 352; }                                               // bright violet -> warm coral pink
    else if (h >= 215 && h < 315) { h = 226 + (h - 215) * 0.08; s = clamp(s * 0.92, 0, 1); }            // night violet -> midnight blue
    else if (h >= 315 || h < 8) { h = 38; s = clamp(s * 1.25 + 0.05, 0, 1); }                            // rose pink -> amber gold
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
      const [R, G, B] = shift(+r, +g, +b);
      return a ? `rgba(${R}, ${G}, ${B}${a})` : `rgb(${R}, ${G}, ${B})`;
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
  function fixNode(el) {
    if (el.nodeType !== 1) return;
    if (el.tagName === 'STYLE') { if (!el.__cc) { el.__cc = 1; el.textContent = recolour(el.textContent); } return; }
    const all = [el, ...el.querySelectorAll('[style], img, image')];
    for (const n of all) {
      const s = n.getAttribute && n.getAttribute('style');
      if (s && n.__ccStyle !== s) { const ns = recolour(s); n.__ccStyle = ns; if (ns !== s) n.setAttribute('style', ns); }   // never recolour twice
      const src = n.getAttribute && (n.getAttribute('src') || n.getAttribute('href'));
      if (src && LOGO.test(src)) n.setAttribute(n.hasAttribute('src') ? 'src' : 'href', 'coach-logo-v1.svg');
    }
  }
  // Extra touches that the colour shift alone can't make.
  const extra = document.createElement('style');
  extra.textContent = `
    :root { --bg1: #0a1330; --bg2: #13204a; }
    #bg { background:
      radial-gradient(ellipse 85% 45% at 50% 108%, rgba(255, 138, 76, .42), transparent 70%),
      radial-gradient(ellipse 60% 30% at 50% 100%, rgba(255, 200, 110, .30), transparent 70%),
      radial-gradient(ellipse 60% 40% at 85% 12%, rgba(255, 120, 140, .18), transparent 70%),
      radial-gradient(ellipse 80% 50% at 40% 30%, rgba(70, 95, 190, .32), transparent 70%),
      linear-gradient(180deg, #070e26, var(--bg2) 55%, #2a2350) !important; }
  `;
  document.head.appendChild(extra);

  fixSheets();
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', '#0a1330'));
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
