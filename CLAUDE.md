# House rules for working on autismkin.com

Read README.md first. These are the rules Peter (the site owner) has set. He is not a developer, so explain changes in plain words.

## Editing the site
- The whole site is `index.html` (English, Spanish, Chinese). Every change must be made in all three languages.
- After any change to `index.html`, or adding a PDF, run `node scripts/build-pages.mjs` and commit what it changes. Never edit the generated copies (`support/`, `guides/`, `es/`, `zh/`, `sitemap.xml`...) by hand. The "pages-check" workflow fails if they are out of date.
- New words go in `T.en` / `T.es` / `T.zh`. Page titles and Google words (`seo_<page>`, `seo_<page>_d`) must be in `T`.
- To check a change visually, open `index.html` with Playwright (serving files from disk); local servers may be blocked.

## Design
- Minimal, innovative, immersive. Fonts: headings in Fraunces (self-hosted in `fonts/`, a free look-alike of the font on superlunardesign.com, chosen by Peter Dec 2026); body text and Chinese use the device system font. No Inter.
- Home page order: hero, Caregiver Course, guides, Visual supports, then the rest.
- Visual supports are for parents first, but must still work for ABA, SLP, OT and teachers.
- Parents can start the course without an account (guest progress is saved on the device).

## Services
- Firebase (accounts, database). Rules live in `firebase/firestore.rules`; Peter pastes them into the Firebase console himself.
- Formspree (contact), MailerLite (newsletter), Zeffy (donations).
- "Kin" question helper: Cloudflare Worker in `ask-server/`, answers only from approved answers in `ask-bank.json`. Its Claude API key is a Cloudflare secret (`ANTHROPIC_API_KEY`), never in code or chat.

## Pull requests
- Work on a branch and open a pull request. Merge only after Peter says yes to that pull request.
