// Builds the real page addresses from index.html, so Google can find each page in each language.
//   node scripts/build-pages.mjs           (run after every change to index.html, then commit the result)
//   node scripts/build-pages.mjs --check   (used by GitHub: fails if someone forgot to run it)
// index.html stays the one file you edit. This script:
//   1. writes the <head> block between <!--ak:head--> and <!--/ak:head--> (title, description, canonical, hreflang)
//   2. copies index.html to /support/, /guides/, /es/, /es/support/ ... with that page's head
//   3. rewrites sitemap.xml
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const CHECK = process.argv.includes("--check");
const out = new Map(); // file -> content
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SITE = "https://autismkin.com";
const LANGS = ["en", "es", "zh"];
const HTML_LANG = { en: "en", es: "es", zh: "zh-Hans" };
const OG_LOCALE = { en: "en_US", es: "es_US", zh: "zh_CN" };
// page id in index.html -> folder, and which words from T make its title and description
const PAGES = [
  { id: "home",      dir: "",                title: null,           desc: "h_lede" },
  { id: "resources", dir: "guides/",         title: "r_title",      desc: "r_lede" },
  { id: "support",   dir: "support/",        title: "bn_title",     desc: "bn_lede" },
  { id: "course",    dir: "course/",         title: "c_title",      desc: "c_lede" },
  { id: "builder",   dir: "visual-supports/",title: "pb_title",     desc: "pb_lede" },
  { id: "faq",       dir: "faq/",            title: "nav_faq",      desc: "meta_faq" },
  { id: "about",     dir: "about/",          title: "a_title",      desc: "meta_about" },
  { id: "donate",    dir: "donate/",         title: "dn_title",     desc: "dn_lede" },
  { id: "contact",   dir: "contact/",        title: "ct_title",     desc: "ct_lede" },
  { id: "privacy",   dir: "privacy/",        title: "nav_privacy",  desc: "meta_privacy" },
];

const src = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const start = src.indexOf("var T = {"), end = src.indexOf("\n}};", start);
if (start < 0 || end < 0) throw new Error("Could not find the T words in index.html");
const ctx = {}; vm.runInNewContext(src.slice(start, end + 4), ctx);
const T = ctx.T;
if (!T || !LANGS.every(l => T[l] && T[l].nav_home)) throw new Error("The T words in index.html did not load");

const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const url = (lang, dir) => SITE + "/" + (lang === "en" ? "" : lang + "/") + dir;
const word = (lang, key) => { const v = T[lang][key] ?? T.en[key]; if (!v) throw new Error(`Missing T.${lang}.${key}`); return v; };

function head(page, lang) {
  const title = page.title ? word(lang, page.title) + " | Autism Kin" : "Autism Kin: " + word(lang, "h_title").replace(/\.$/, "");
  const desc = word(lang, page.desc), self = url(lang, page.dir);
  return [
    `<!--ak:head (written by scripts/build-pages.mjs from T: edit the words there, not here) -->`,
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    `<link rel="canonical" href="${self}">`,
    ...LANGS.map(l => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${url(l, page.dir)}">`),
    `<link rel="alternate" hreflang="x-default" href="${url("en", page.dir)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${self}">`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}">`,
    `<!--/ak:head-->`,
  ].join("\n");
}

const HEAD_RE = /<!--ak:head[\s\S]*?<!--\/ak:head-->/;
if (!HEAD_RE.test(src)) throw new Error("index.html has no <!--ak:head--> block");
const page = (p, lang) => src.replace(HEAD_RE, () => head(p, lang)).replace(/<html lang="[^"]*"/, `<html lang="${HTML_LANG[lang]}"`);

// Every page in every language.
const made = [];
for (const lang of LANGS) for (const p of PAGES) {
  const file = path.join(ROOT, lang === "en" ? "" : lang, p.dir, "index.html");
  out.set(file, page(p, lang));
  made.push(url(lang, p.dir));
}

// Sitemap: every page in every language, then the guide PDFs.
const today = new Date().toISOString().slice(0, 10);
const lastmod = f => { try { return execFileSync("git", ["log", "-1", "--format=%cs", "--", f], { cwd: ROOT }).toString().trim() || today; } catch (e) { return today; } };
const pdfs = fs.readdirSync(path.join(ROOT, "pdfs")).filter(f => f.endsWith(".pdf")).sort();
const lines = ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
const pageMod = lastmod("index.html");
for (const p of PAGES) for (const lang of LANGS) {
  lines.push(`  <url><loc>${url(lang, p.dir)}</loc><lastmod>${pageMod}</lastmod>` +
    LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${url(l, p.dir)}"/>`).join("") +
    `<priority>${p.id === "home" ? "1.0" : "0.9"}</priority></url>`);
}
for (const f of pdfs) lines.push(`  <url><loc>${SITE}/pdfs/${f}</loc><lastmod>${lastmod("pdfs/" + f)}</lastmod><priority>0.8</priority></url>`);
lines.push("</urlset>", "");
out.set(path.join(ROOT, "sitemap.xml"), lines.join("\n"));

if (CHECK) {
  // Dates in the sitemap move with every commit, so they are left out of the comparison.
  const norm = (f, t) => f.endsWith("sitemap.xml") ? t.replace(/<lastmod>[^<]*<\/lastmod>/g, "") : t;
  const stale = [...out].filter(([f, t]) => !fs.existsSync(f) || norm(f, fs.readFileSync(f, "utf8")) !== norm(f, t)).map(([f]) => path.relative(ROOT, f));
  if (stale.length) { console.error("These files are out of date. Run: node scripts/build-pages.mjs\n  " + stale.join("\n  ")); process.exit(1); }
  console.log(`All ${out.size} generated files are up to date.`);
  process.exit(0);
}
for (const [f, t] of out) { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, t); }
console.log(`Wrote ${made.length} pages and sitemap.xml (${made.length + pdfs.length} addresses).`);
