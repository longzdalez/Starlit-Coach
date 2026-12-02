# ✨ Starlit Living

A free app for looking after yourself and living a happy, contented life: daily check-ins, practices, a sleep tracker, journaling, intentions, reading, guides, reels and useful links.

Made from the Shroom Buddies app, with the mushroom parts and the forum taken out.


- **No app store, no accounts, no cost.** It's a web app you add to your home screen on Android or iPhone.
- **All personal data stays on each phone** (browser storage). Settings → Backup exports and imports it.
- **Works offline** after the first visit.
- Plain HTML, CSS and JavaScript only. No paid services or libraries.

## Pages (swipe left and right, or use the bottom bar; the house at the top goes home)
1. **Home**: quote, today's progress, and *How are you today?* (mood, energy and focus for morning, afternoon and evening, plus this week)
2. 🌙 **Sleep Tracker**: month calendar and sleep logging (hours, or "Slept well") for any day, plus bedtime and wake-up reminders
3. 📈 **Graph**: your daily average (mood, energy and focus) over 1 week to 3 months, with the separate lines, day details, best time of day and how things connect
4. 🎯 **Intentions**: two-column list with tick boxes (ticked items hide on the page)
5. 🧘 **Practices**: daily checklist
6. 📓 **Journal**: mood, energy, intention and notes (type or speak)
7. 🥗 **Food & Supplements**: supplements (with how often and calendar alarms) and food
8. 💡 **Literature & Related Material**: Material and Author / Source, with tick boxes, plus 📚 Reading ideas
9. 📖 **Guides & Reels**: wellbeing guides, reels, and Related Material lists

Tap a box to open it. Press and hold a list to add, change or remove things. ⚙️ opens Settings.

## Shared files the owner edits on GitHub
- `reels.json`: reels everyone sees
- `links.json`: Related Material everyone sees
- `guides/`: the guides
- `quotes.json`: quote of the day
- `site.json`: website button and admin passphrase fingerprint

## Publish it (free, GitHub Pages)
1. On GitHub, open this repo → **Settings → Pages**.
2. Set **Branch** to `main`, folder `/ (root)`, and press **Save**.
3. After a minute or two the app is live at **https://longzdalez.github.io/Starlit-Living/**

## How people install it
- **Android (Chrome):** open the link, tap ⋮ → **Install app** (or **Add to Home screen**).
- **iPhone (Safari):** open the link in *Safari*, tap Share ⬆️ → **Add to Home Screen**.

## Admin (only the owner can change guides and reels)
The admin passphrase is the same one as Shroom Buddies (site.json was copied over). Sign in from ⚙️ Settings → **Admin**.

Changes that reach everyone are made through GitHub, and only people with write access to this repo can commit. The app's admin sign-in simply hides the editing tools from everyone else.

## Adding content (admin)
- **Guides:** edit the `.md` files in `guides/`, or use Guide editing in the app. A new guide is a new `.md` file listed in `guides/guides.json`.
- **Reels for everyone:** add `{"title": "…", "url": "https://…"}` to `reels.json`.
- **Quotes:** edit `quotes.json`.
- **Website button:** put your address in `site.json` as `"website": "https://…"`.

## Updating the app
When you change files, bump `CACHE` in `sw.js` (e.g. `sl-v2`) so phones pick up the new version.
