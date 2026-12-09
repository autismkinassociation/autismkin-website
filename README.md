# Autism Kin website

Public website for Autism Kin Association, served at https://autismkin.com via GitHub Pages.

- `index.html` – the one file to edit: the whole site (English, Spanish, Chinese), Caregiver Course, accounts and admin dashboard (`/#admin`)
- `pdfs/` – downloadable family guides; `img/` – images
- `firebase/firestore.rules` – database security rules (paste into Firebase console → Firestore → Rules)
- `CNAME` – custom domain for GitHub Pages

## Page addresses

Each main page has its own address in each language, for example `/support/`, `/es/guides/` and `/zh/faq/`.
These folders are copies of `index.html` made by a script, with the right title, description and language links for Google.

After any change to `index.html` (or adding a PDF), run this and commit what it changes:

    node scripts/build-pages.mjs

The script also writes a readable page for each guide in each language (for example `/guides/iep-meeting-prep/`), from the read-aloud text in `listen/`.

## Google (search)

- The title and description Google shows for each page are the `seo_<page>` and `seo_<page>_d` words in `T` inside `index.html` (for example `seo_course`). Change them there, then run the script.
- The script also fills each copy with that page's words and real links, and adds structured data (course, FAQ, guides) so Google can read each page without running its scripts.

Never edit the copies or `sitemap.xml` by hand. This includes the guide pages in `guides/<guide>/`. GitHub checks every push and shows a red X if the copies are out of date.
Old links such as `autismkin.com/#support` still work and move to the new address.

## Weekly link check

Every Monday GitHub checks the outside links (state programs, agencies) with `scripts/check-links.mjs`.
If any are dead it opens an issue called "Dead links on the site" with the list, and closes it once they work again.
You can also run it any time from the repository's Actions tab ("Weekly link check" → "Run workflow").
