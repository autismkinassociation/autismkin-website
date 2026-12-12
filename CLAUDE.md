# House rules for working on autismkin.com

Read README.md first. These are the rules Peter (the site owner) has set. He is not a developer, so explain changes in plain words.

## Editing the site
- The whole site is `index.html` (English, Spanish, Chinese). Every change must be made in all three languages.
- After any change to `index.html`, or adding a PDF, run `node scripts/build-pages.mjs` and commit what it changes. Never edit the generated copies (`support/`, `guides/`, `es/`, `zh/`, `sitemap.xml`...) by hand. The "pages-check" workflow fails if they are out of date.
- New words go in `T.en` / `T.es` / `T.zh`. Page titles and Google words (`seo_<page>`, `seo_<page>_d`) must be in `T`.
- To check a change visually, open `index.html` with Playwright (serving files from disk); local servers may be blocked.

## Design
- Light mode is the default for everyone (the device setting is ignored); dark mode is a switch in the menu (About dropdown on computers, bottom of the menu on phones and tablets).
- Minimal, innovative, immersive. Fonts: headings in Fraunces (self-hosted in `fonts/`, a free look-alike of the font on superlunardesign.com, chosen by Peter Dec 2026); body text and Chinese use the device system font. No Inter.
- Home page (simplified Dec 2026, phone-first): hero (Start the free course, plus a short-video invitation card; no glowing background effects), then a welcoming directory ("We're glad you're here.") (Caregiver Course, Video library, Guide library, Visual supports, Find support, FAQ; boxes equal height), then the moving guide shelf, then "Not sure where to start?" (one "Start here" card plus a line of links), then the note from our founder, then the start-the-course band. Keep it short: details belong on each page, not the home page.
- Visual supports are for parents first, but must still work for ABA, SLP, OT and teachers.
- Visual supports page (Dec 2026): a starting page of kinds of visuals; each opens its own view at `/visual-supports/?v=<kind>` with Autism Kin ready-made examples (branded with the logo when printed) and a simple maker. Every board can be printed, used full-screen on a phone (tap to check off, choose, earn stars, build sentences; words read aloud), saved on the device ("My boards") or shared as a link (`?b=`, no account, own photos never leave the device). The page stays in board-only print mode so iPhone printing prints just the board.
- Course lessons: each lesson shows its short video at the top (progress shared with the Video library) and, under "Try this at home", ready-made visuals that match it (`LESSON_VISUALS` in `index.html`; links open `/visual-supports/?v=<kind>&q=<example>`).
- Parents can start the course without an account (guest progress is saved on the device).

- Home-screen app (Dec 2026): `manifest.webmanifest` (opens at Visual supports) and `sw.js` (offline support). Pages load from the network first and fall back to the saved copy offline; videos are never stored. If you change what `sw.js` saves, bump `CACHE` ("ak-v1" → "ak-v2") so phones refresh it. On phones, every page invites families to install it: a "Get the free Autism Kin app" pop-up when the site opens (not again for 7 days after "Not now", never once installed) and a card in the footer (install button where the browser allows it, Share → Add to Home Screen steps on iPhone).

## Services
- Firebase (accounts, database). Rules live in `firebase/firestore.rules`; Peter pastes them into the Firebase console himself.
- Formspree (contact), MailerLite (newsletter), Zeffy (donations).
- Video library (`/videos/`): the Caregiver Course videos (English and Spanish, with captions and preview images) live in the Cloudflare R2 bucket `autismkin-videos` under `v1/`, and are served by the Cloudflare Worker in `video-server/` (https://autismkin-videos.peter-rodriguez.workers.dev). The list of videos and their lengths is `VIDEO_LEN` in `index.html`. To replace a video, upload it again under the same name; to add one, upload it and add it to `VIDEO_LEN`.
- "Kin" question helper: Cloudflare Worker in `ask-server/`, answers only from approved answers in `ask-bank.json`. Its Claude API key is a Cloudflare secret (`ANTHROPIC_API_KEY`), never in code or chat.

## Usage counters (Admin page)
- Anonymous counters only (`Track.hit(name)` → `stats/{all|YYYY-MM}/c/{name}` in Firebase; names `[a-z0-9_]{1,60}`). Nothing personal is stored.
- Videos: `vid_view_p<pillar>_<overview|l1..l3>_<en|es>` (a video started) and `vid_done_...` (played to the end), from the Video library and course lessons.
- Visual supports: `vis_<play|print|save|share>_<ready-made name>` or `vis_..._custom_<kind>`; `app_installed` for home-screen installs.
- The Admin page shows these in the Videos and Visual supports sections, in By month, and in the CSV report.
- Test copies on localhost never count toward the real numbers (they stay in the browser).

## Pull requests
- Work on a branch and open a pull request. Merge only after Peter says yes to that pull request.
