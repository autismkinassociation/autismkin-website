# Autism Kin website

Public website for Autism Kin Association, served at https://autismkin.com via GitHub Pages.

- `index.html` – the English home page, and the markup every page shares (English, Spanish, Chinese)
- `assets/site.css` – styles; `assets/app.js` – pages, text in three languages, forms; `assets/course.js` – Caregiver Course, accounts and admin dashboard (`/#admin`)
- `pdfs/` – downloadable family guides; `img/` – images
- `firebase/firestore.rules` – database security rules (paste into Firebase console → Firestore → Rules)
- `CNAME` – custom domain for GitHub Pages

## Page addresses

Each public page has its own address in each language, so search engines can list it:
`/about/`, `/es/about/`, `/zh/about/`, and so on for course, resources, faq, contact, donate and privacy
(`/`, `/es/` and `/zh/` are the home pages). Old links such as `/#about` still work. The course and
admin screens stay at `/#learn` and `/#admin`.

## After every change

The folders `about/`, `es/`, `zh/` … and `sitemap.xml` are copies made from `index.html` and `assets/`.
Don't edit them by hand. After changing `index.html` or anything in `assets/` (or adding a PDF), run:

```bash
node tools/build.js
```

and commit everything it changes. A check on GitHub fails if this step was skipped.
