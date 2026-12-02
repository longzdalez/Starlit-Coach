/* Starlit Living: "About & legal" folders in Settings (AI Handiwork, Disclaimer, Privacy).
   Loaded after app-v6.js. Adds a card to the end of Settings. */
'use strict';

const ABOUT_UPDATED = '1 December 2026';
const ABOUT = [
  { id: 'ai', icon: '🤝', tab: 'AI Handiwork', html: `
    <h3>Human wisdom, AI handiwork</h3>
    <p>Starlit Living is a human project. What goes into it, and the vision behind it, comes from the Starlit Living team.</p>
    <p>We used AI (Claude, made by Anthropic) as <b>skilled labour</b>. It wrote the code, laid out the screens and tidied the wording, always working from our instructions, and we check the results.</p>
    <p>The <b>starter guides</b> were drafted with AI help from well-known, widely shared wellbeing advice. We are reading, changing and adding to them over time, in our own words.</p>
    <div class="about-split">
      <div><b>What AI did</b><ul><li>Writing the app's code</li><li>Design, layout and animation</li><li>Drafting the starter guides and tidying wording</li></ul></div>
      <div><b>What AI did not do</b><ul><li>Decide what the app is for</li><li>Have the final say on the guides</li><li>Give medical or legal advice</li></ul></div>
    </div>
    <p class="muted small-text">AI can make mistakes, and so can people. If you spot something wrong, please let us know.</p>` },

  { id: 'waiver', icon: '📜', tab: 'Disclaimer', html: `
    <h3>Starlit Living disclaimer</h3>
    <p class="muted small-text">Please read this. By using Starlit Living, including its guides and tools, you agree to it.</p>
    <h4>1. General information only</h4>
    <p>Everything in this app is shared for general wellbeing, education and personal reflection. It is not medical, psychological or legal advice, and it is not a substitute for advice from a qualified professional.</p>
    <h4>2. Your health comes first</h4>
    <p>Speak to your doctor or another qualified health professional before making big changes to your diet, exercise, sleep or supplements, especially if you have a health condition, take any medication, or are pregnant or breastfeeding.</p>
    <h4>3. No guarantees</h4>
    <p>We work hard to keep our information accurate and up to date, but we make no promises that it is complete, correct or suitable for you.</p>
    <h4>4. Limitation of liability</h4>
    <p>To the fullest extent permitted by law, Starlit Living, its creators and contributors are not responsible for any injury, illness, loss or damage arising from acting on any information in this app. Nothing here limits any liability that cannot be limited by law.</p>
    <h4>If you're struggling</h4>
    <p>In an emergency call <b>999</b> (or your local emergency number). For urgent medical advice in the UK call <b>111</b>. To talk to someone any time, call Samaritans free on <b>116 123</b>.</p>` },

  { id: 'privacy', icon: '🔒', tab: 'Privacy', html: `
    <h3>Your privacy</h3>
    <h4>Your tracker, journal and lists</h4>
    <p>Everything you enter (check-ins, sleep, practices, journal, food, supplements, intentions and lists) is stored <b>only on your phone</b>. It is never sent to us or anyone else. Backups are files you save and control.</p>
    <h4>Other services</h4>
    <p>Guides and shared content load from GitHub. Reels you watch are shown by Instagram, Facebook, TikTok or YouTube, which may use their own cookies. Links open other websites with their own privacy policies.</p>` },
];

ui.aboutTab = ui.aboutTab || 'ai';

function aboutCard() {
  const cur = ABOUT.find(a => a.id === ui.aboutTab) || ABOUT[0];
  return `<div class="card about-card"><h2>📖 About & legal</h2>
    <div class="folder-tabs">${ABOUT.map(a => `<button class="${a.id === cur.id ? 'on' : ''}" data-do="aboutTab" data-v="${a.id}">${a.icon} ${a.tab}</button>`).join('')}</div>
    <div class="folder-body">${cur.html}<p class="muted small-text about-date">Last updated ${ABOUT_UPDATED}</p></div></div>`;
}

// add the card to the end of Settings
const settingsBodyBeforeAbout = settingsBody;
settingsBody = function () { return settingsBodyBeforeAbout() + aboutCard(); };

actions.aboutTab = (d, el) => {
  ui.aboutTab = d.v;
  const card = el.closest('.about-card');
  if (card) { card.outerHTML = aboutCard(); return true; }
};

/* ----- Share the app (top of Settings) ----- */
const SHARE_URL = 'https://longzdalez.github.io/Starlit-Living/';
const shareText = () => [
  '✨ Starlit Living: a free app',
  '',
  'A gentle companion for looking after yourself and living a happier, more contented life.',
  '',
  '✨ Check in your mood, energy and focus each day',
  '🌙 Log your sleep, practices and journal',
  '📈 See on a graph what seems to help you',
  '📖 Read simple guides to wellbeing and happiness',
  '',
  'Everything stays private on your phone. Nothing to buy, nothing to sell.',
  '',
  'Open the link, then tap Add to Home screen:',
].join('\n');

function shareCard() {
  return `<div class="card share-card"><h2>💌 Share Starlit Living</h2>
    <p class="muted">Send the app to a friend. They get their own fresh copy. None of your entries are shared.</p>
    <button class="wide" data-do="shareApp">📤 Share the app</button>
    <button class="ghost wide mt" data-do="copyAppLink">🔗 Copy link</button></div>`;
}

const settingsBodyBeforeShare = settingsBody;
settingsBody = function () { return shareCard() + settingsBodyBeforeShare(); };

actions.shareApp = async (d, el) => {
  if (navigator.share) {
    try { await navigator.share({ title: 'Starlit Living', text: shareText(), url: SHARE_URL }); return; }
    catch (e) { if (e && e.name === 'AbortError') return; }
  }
  return actions.copyAppLink(d, el);
};

actions.copyAppLink = async (d, el) => {
  const ok = await copyText(shareText() + '\n' + SHARE_URL);
  toast(ok ? 'Link copied. Paste it into a message.' : SHARE_URL);
  if (ok && el) sparkleFrom(el, 14, 50);
};

/* ----- Why Starlit Living? (very top of Settings) ----- */
function whyCard() {
  const open = !!ui.whyOpen;
  return `<div class="card why-card ${open ? 'open' : ''}">
    <button class="why-head" data-do="whyToggle" aria-expanded="${open}"><span class="why-folder">${open ? '📂' : '📁'}</span>
      <span class="why-title">✨ Why Starlit Living?<small>${open ? 'Tap to close' : 'Tap to open: what the app is for'}</small></span><span class="chev">${open ? '⌄' : '›'}</span></button>
    ${open ? `<div class="folder-body why-body">
    <p>Small, everyday ways of looking after yourself, like sleep, movement, good food, time outdoors, kindness and a few quiet minutes, add up. Starlit Living is here to help you see which ones lift <b>your</b> mood, energy and focus.</p>
    <p>Each day you can note how you feel, how you slept, your practices, what you eat and your journal. Over time the <b>📈 Graph</b> puts it all side by side, so you can see in front of your own eyes what seems to make a difference for you.</p>
    <p>None of it is compulsory: add as much or as little as you like. The more you put in, the clearer your picture becomes, and seeing your own progress can help keep you going.</p>
    <h3>📖 Guides to a contented life</h3>
    <p>The guides cover the basics of looking after your body and mind, and the simple, well-tested habits linked with feeling happier and more at peace. Read them in any order, a little at a time.</p>
    <p class="muted small-text">Everything you log stays private on this phone.</p></div>` : ''}</div>`;
}
actions.whyToggle = () => { ui.whyOpen = !ui.whyOpen; drawSheet(true); return true; };

const settingsBodyBeforeWhy = settingsBody;
settingsBody = function () { return whyCard() + settingsBodyBeforeWhy(); };
