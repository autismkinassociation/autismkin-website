// Builds the real page addresses from index.html, so Google can find and read each page in each language.
//   node scripts/build-pages.mjs           (run after every change to index.html, then commit the result)
//   node scripts/build-pages.mjs --check   (used by GitHub: fails if someone forgot to run it)
// index.html stays the one file you edit. This script:
//   1. writes the <head> block between <!--ak:head--> and <!--/ak:head--> (title, description, canonical, hreflang, structured data)
//   2. copies index.html to /support/, /guides/, /es/, /es/support/ ... with that page's head
//   3. fills each copy with that page's words and real links, so Google reads the text even before the page's script runs
//   4. writes a readable page for each guide (/guides/<guide>/, /es/guides/<guide>/ ...) from listen/<guide>-<lang>.json
//   5. rewrites sitemap.xml
// Titles and descriptions for Google are the seo_<page> and seo_<page>_d words in T (falling back to the page's own title and lede).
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
const LANG_NAME = { en: "English", es: "Español", zh: "中文" };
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
const DIR = Object.fromEntries(PAGES.map(p => [p.id, p.dir]));

// ----- read the words and lists from index.html -----
const src = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
// From position `at`, returns the source up to the bracket that closes the first one opened (strings skipped).
function balanced(at) {
  let depth = 0, q = null;
  for (let j = at; j < src.length; j++) {
    const c = src[j];
    if (q) { if (c === "\\") j++; else if (c === q) q = null; continue; }
    if (c === '"' || c === "'" || c === "`") q = c;
    else if ("{[(".includes(c)) depth++;
    else if ("}])".includes(c) && --depth === 0) return src.slice(at, j + 1);
  }
  throw new Error("Unclosed bracket in index.html at " + at);
}
const ctx = {};
for (const name of ["T", "DOCS", "GUIDE_GROUPS", "FAQ"]) {
  const at = src.indexOf("var " + name + " = ");
  if (at < 0) throw new Error(`Could not find ${name} in index.html`);
  vm.runInNewContext(balanced(at) + ";", ctx);
}
// Words added later with Object.assign(T.en, {...}) count too.
for (let at = src.indexOf("Object.assign(T."); at > -1; at = src.indexOf("Object.assign(T.", at + 1)) vm.runInNewContext(balanced(at) + ";", ctx);
const { T, DOCS, GUIDE_GROUPS, FAQ } = ctx;
if (!T || !LANGS.every(l => T[l] && T[l].nav_home)) throw new Error("The T words in index.html did not load");

const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const url = (lang, dir) => SITE + "/" + (lang === "en" ? "" : lang + "/") + dir;
const rel = (lang, dir) => "/" + (lang === "en" ? "" : lang + "/") + dir;
const word = (lang, key) => { const v = T[lang][key] ?? T.en[key]; if (!v) throw new Error(`Missing T.${lang}.${key}`); return v; };
const maybe = (lang, key) => T[lang][key] ?? T.en[key];
const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;
const ORG = { "@type": "NGO", "@id": SITE + "/#org", name: "Autism Kin Association", url: SITE + "/" };
const titleOf = (p, lang) => maybe(lang, "seo_" + p.id) || (p.title ? word(lang, p.title) + " | Autism Kin" : "Autism Kin: " + word(lang, "h_title").replace(/[.。]$/, ""));
const descOf = (p, lang) => maybe(lang, "seo_" + p.id + "_d") || word(lang, p.desc);
const crumbs = (lang, items) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList",
  itemListElement: items.map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: u })) });

// Structured data (schema.org) for each page, so Google understands what the page is.
function data(p, lang) {
  const self = url(lang, p.dir), inLanguage = HTML_LANG[lang], name = p.title ? word(lang, p.title) : "Autism Kin";
  const list = [];
  if (p.id === "home") list.push({ "@context": "https://schema.org", "@type": "WebSite", name: "Autism Kin", url: self, inLanguage, publisher: ORG });
  else list.push(crumbs(lang, [[word(lang, "nav_home"), url(lang, "")], [name, self]]));
  if (p.id === "course") list.push({ "@context": "https://schema.org", "@type": "Course", name: word(lang, "c_title"), description: descOf(p, lang), url: self, inLanguage,
    provider: ORG, isAccessibleForFree: true, educationalLevel: "Beginner", audience: { "@type": "EducationalAudience", educationalRole: "parent" },
    offers: { "@type": "Offer", category: "Free", price: 0, priceCurrency: "USD" },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: "PT1H" } });
  if (p.id === "faq") { const f = FAQ[lang] || FAQ.en;
    list.push({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage, mainEntity: f.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }); }
  if (p.id === "builder") list.push({ "@context": "https://schema.org", "@type": "WebApplication", name: word(lang, "pb_title"), description: descOf(p, lang), url: self, inLanguage,
    applicationCategory: "EducationalApplication", operatingSystem: "Any", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "USD" }, publisher: ORG });
  if (p.id === "resources") list.push({ "@context": "https://schema.org", "@type": "ItemList", name: word(lang, "r_title"),
    itemListElement: DOCS.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: word(lang, docKey(d.slug) + "_t"), url: url(lang, "guides/" + d.slug + "/") })) });
  return list.map(ld);
}

function head(p, lang) {
  const title = titleOf(p, lang), desc = descOf(p, lang), self = url(lang, p.dir);
  return [
    `<!--ak:head (written by scripts/build-pages.mjs from T: edit the words there, not here) -->`,
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    `<link rel="canonical" href="${self}">`,
    ...LANGS.map(l => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${url(l, p.dir)}">`),
    `<link rel="alternate" hreflang="x-default" href="${url("en", p.dir)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${self}">`,
    `<meta property="og:locale" content="${OG_LOCALE[lang]}">`,
    ...data(p, lang),
    `<!--/ak:head-->`,
  ].join("\n");
}

// ----- the page's own words in the copy -----
const docKey = slug => "d_" + slug.replace(/-/g, "_");
// Fills <tag data-t="key">…</tag> (plain text only) with the word, or empties it when it sits in another page.
const fillWords = (html, lang, keep) => html.replace(/<([a-z0-9]+)\b([^>]*?\sdata-t="([^"]+)"[^>]*)>([^<]*)<\/\1>/g,
  (m, tag, attrs, key, _old) => `<${tag}${attrs}>${keep && T[lang][key] != null ? esc(T[lang][key]) : keep && T.en[key] != null ? esc(T.en[key]) : ""}</${tag}>`);
// Menu and page links point at the real address in this language (the script also keeps them as one-page links).
const fixLinks = (html, lang) => html.replace(/<a\b[^>]*>/g, a => {
  const go = (a.match(/\sdata-go="([a-z]+)"/) || [])[1] || (a.match(/\shref="#([a-z]+)"/) || [])[1];
  if (!go || !(go in DIR)) return a;
  a = a.replace(/\shref="[^"]*"/, ` href="${rel(lang, DIR[go])}"`);
  return /\sdata-go=/.test(a) ? a : a.replace(/^<a\b/, `<a data-go="${go}"`);
});
const between = (html, name, inner) => html.replace(new RegExp(`<!--ak:${name}-->[\\s\\S]*?<!--/ak:${name}-->`), `<!--ak:${name}-->${inner}<!--/ak:${name}-->`);

function faqHtml(lang) {
  const c = FAQ[lang] || FAQ.en;
  return `<div class="page-head"><h1 tabindex="-1">${esc(c.title)}</h1><p>${esc(c.lede)}</p></div><div class="faq-list">` +
    c.items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("") +
    `</div><p class="faq-more"><span>${esc(c.more)}</span> <a class="text-link" data-go="contact" href="${rel(lang, DIR.contact)}" data-nav="contact">${esc(c.more_link)}</a></p>`;
}
function shelfHtml(lang) {
  return GUIDE_GROUPS.map(([g, slugs]) => `<section class="g-group"><div class="g-head"><div><h2>${esc(word(lang, g + "_t"))}</h2><p>${esc(word(lang, g + "_d"))}</p></div></div><div class="g-grid">` +
    slugs.map(slug => { const k = docKey(slug);
      return `<article class="doc"><div><p class="meta">${esc(word(lang, k + "_m"))}</p><h3><a href="${rel(lang, "guides/" + slug + "/")}">${esc(word(lang, k + "_t"))}</a></h3><p class="desc">${esc(word(lang, k + "_d"))}</p></div></article>`; }).join("") +
    `</div></section>`).join("");
}

const HEAD_RE = /<!--ak:head[\s\S]*?<!--\/ak:head-->/;
if (!HEAD_RE.test(src)) throw new Error("index.html has no <!--ak:head--> block");
for (const m of ["faq", "shelf"]) if (!src.includes(`<!--ak:${m}-->`)) throw new Error(`index.html has no <!--ak:${m}--> block`);
function page(p, lang) {
  let html = src.replace(HEAD_RE, () => head(p, lang)).replace(/<html lang="[^"]*"/, `<html lang="${HTML_LANG[lang]}"`);
  const b = html.indexOf("<body"), e = html.lastIndexOf("</body>");
  // Only the page's HTML is touched, never the scripts.
  const body = html.slice(b, e).split(/(<script\b[\s\S]*?<\/script>)/).map((part, i) => {
    if (i % 2) return part;
    part = part.replace(/(<main\b[^>]*\sdata-page="([a-z]+)"[^>]*>)([\s\S]*?)(<\/main>)/g, (m, open, id, inner, close) => {
      open = open.replace(/\shidden(?=[\s>])/, "");
      if (id !== p.id) open = open.replace(/>$/, " hidden>");
      return open + fillWords(inner, lang, id === p.id) + close;
    });
    // Words outside the pages (menu, footer) are filled on every page.
    part = part.split(/(<main\b[\s\S]*?<\/main>)/).map((x, j) => j % 2 ? x : fillWords(x, lang, true)).join("");
    return fixLinks(part, lang);
  }).join("");
  html = html.slice(0, b) + body + html.slice(e);
  html = between(html, "faq", p.id === "faq" ? faqHtml(lang) : "");
  html = between(html, "shelf", p.id === "resources" ? shelfHtml(lang) : "");
  return html;
}

// Every page in every language.
const made = [];
for (const lang of LANGS) for (const p of PAGES) {
  const file = path.join(ROOT, lang === "en" ? "" : lang, p.dir, "index.html");
  out.set(file, page(p, lang));
  made.push(url(lang, p.dir));
}

// ----- one readable page per guide and language -----
const GW = {
  en: { lib: "Guide library", dl: "Download the free PDF", pages: "{n} pages", other: "Also in", inside: "What's inside", read: "Read the guide",
        free: "Free to print and share with family, teachers and other parents.", next: "Want to go further?", course: "Take the free Caregiver Course", glossary: "Words to know", top: "Back to top" },
  es: { lib: "Biblioteca de guías", dl: "Descargar el PDF gratis", pages: "{n} páginas", other: "También en", inside: "Contenido", read: "Lea la guía",
        free: "Gratis para imprimir y compartir con su familia, maestros y otros padres.", next: "¿Quiere aprender más?", course: "Tome el Curso para Cuidadores gratis", glossary: "Palabras clave", top: "Volver arriba" },
  zh: { lib: "指南库", dl: "免费下载 PDF", pages: "{n} 页", other: "其他语言", inside: "内容", read: "阅读指南",
        free: "可免费打印并分享给家人、老师和其他家长。", next: "想了解更多？", course: "参加免费家长课程", glossary: "关键词汇", top: "返回顶部" },
};
// The read-aloud text has each heading at its start; split it into short paragraphs at sentence ends.
function paras(text, heading, lang) {
  let t = text.trim();
  if (heading && t.startsWith(heading)) t = t.slice(heading.length).replace(/^[.。:：]\s*/, "");
  const sentences = t.match(lang === "zh" ? /[^。！？]+[。！？]?\s*/g : /[^.!?]+(?:[.!?]+["”’)]?|$)\s*/g) || [t];
  const out = []; let cur = "";
  for (const s of sentences) { cur += s; if (cur.length > (lang === "zh" ? 160 : 420)) { out.push(cur.trim()); cur = ""; } }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
const GUIDE_CSS = `:root{--bg:#F9F7F1;--panel:#EFE9D8;--fg:#1B2A4A;--muted:#4E5A72;--accent:#D9A441;--accent-text:#7C5A14;--rule:#DDD5C2;--btn-bg:#1B2A4A;--btn-fg:#F9F7F1;--mark-a:#1B2A4A;--mark-b:#D9A441;
--display:"Inter", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;--body:"Inter", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif}
@media (prefers-color-scheme:dark){:root{--bg:#101828;--panel:#1B2740;--fg:#F2EEE3;--muted:#B6BECD;--accent:#E2B45A;--accent-text:#E9C783;--rule:#2A3756;--btn-bg:#E2B45A;--btn-fg:#101828;--mark-a:#F2EEE3;--mark-b:#E2B45A;color-scheme:dark}}
:lang(zh){--display:"Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;--body:"Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:1rem/1.7 var(--body);-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration-color:var(--accent);text-underline-offset:.2em}
.wrap{max-width:46rem;margin:0 auto;padding:0 1.25rem}
header{border-bottom:1px solid var(--rule)}header .wrap{display:flex;align-items:center;gap:1rem;flex-wrap:wrap;padding-top:.9rem;padding-bottom:.9rem}
.brand{display:flex;align-items:center;gap:.6rem;text-decoration:none;font:600 1.35rem/1 var(--display)}.brand svg{width:2.6rem;height:auto}
header nav{margin-left:auto;display:flex;gap:1rem;font-size:.95rem}header nav a{text-decoration:none}header nav a:hover{text-decoration:underline}
.crumb{margin:2rem 0 .4rem;font-size:.9rem;color:var(--muted)}.meta{margin:0;color:var(--accent-text);font-size:.85rem;letter-spacing:.04em;text-transform:uppercase}
h1{font:600 clamp(2.1rem,6vw,3.1rem)/1.08 var(--display);margin:.3rem 0 .8rem}h2{font:600 1.65rem/1.2 var(--display);margin:2.6rem 0 .6rem}
.lede{font-size:1.15rem;color:var(--muted);margin:0 0 1.4rem}
.top{display:grid;grid-template-columns:1fr 9.5rem;gap:1.5rem;align-items:start}.top img{width:100%;height:auto;border-radius:6px;box-shadow:0 6px 22px rgba(27,42,74,.16)}
@media (max-width:34rem){.top{grid-template-columns:1fr}.top img{display:none}header nav{margin-left:0;width:100%;gap:1.1rem;font-size:.92rem;line-height:1.3}}
.btn{display:inline-block;background:var(--btn-bg);color:var(--btn-fg);padding:.7rem 1.2rem;border-radius:999px;text-decoration:none;font-weight:600}
.alt{margin:.8rem 0 0;font-size:.95rem;color:var(--muted)}.alt a{margin-left:.5rem}.note{font-size:.95rem;color:var(--muted)}
.toc{background:var(--panel);border-radius:10px;padding:1.1rem 1.4rem;margin:2rem 0}.toc h2{margin:0 0 .4rem;font-size:1.3rem}.toc ol{margin:0;padding-left:1.3rem}
section p{margin:0 0 1rem}.next{border-top:1px solid var(--rule);margin-top:3rem;padding:1.6rem 0 3rem}
footer{border-top:1px solid var(--rule);padding:1.4rem 0 2.4rem;font-size:.9rem;color:var(--muted)}`;
const MARK = `<svg viewBox="-6 27 108 56" aria-hidden="true" fill="none" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M48 55 C60 77 96 79 96 55 C96 31 60 33 48 55" stroke="var(--mark-b)"/><path d="M48 55 C36 33 0 31 0 55 C0 79 36 77 48 55" stroke="var(--mark-a)"/></svg>`;

function guidePage(d, lang) {
  const g = GW[lang], k = docKey(d.slug), dir = "guides/" + d.slug + "/", self = url(lang, dir);
  const title = word(lang, k + "_t"), desc = word(lang, k + "_d");
  const read = JSON.parse(fs.readFileSync(path.join(ROOT, "listen", `${d.slug}-${lang}.json`), "utf8"));
  const secs = read.map(([, h, text], i) => ({ id: "s" + (i + 1), h: h || g.glossary, ps: paras(text, h || "", lang) })).filter(s => s.ps.length);
  const pdf = l => `/pdfs/autismkin-${d.slug}-${l}.pdf`;
  const n = d.pages[lang];
  const fullTitle = `${title} | ${lang === "en" ? "Free Autism Guide" : lang === "es" ? "Guía gratuita sobre autismo" : "免费自闭症指南"} | Autism Kin`;
  return `<!doctype html>
<html lang="${HTML_LANG[lang]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Written by scripts/build-pages.mjs from index.html and listen/${d.slug}-${lang}.json: do not edit by hand -->
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${self}">
${LANGS.filter(l => d.pages[l]).map(l => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${url(l, dir)}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${url("en", dir)}">
<meta name="theme-color" content="#1B2A4A">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="article"><meta property="og:site_name" content="Autism Kin">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${self}"><meta property="og:locale" content="${OG_LOCALE[lang]}">
<meta property="og:image" content="${SITE}/img/thumbs/autismkin-${d.slug}-${lang}.jpg"><meta name="twitter:card" content="summary">
${ld({ "@context": "https://schema.org", "@type": ["Article", "LearningResource"], headline: title, description: desc, inLanguage: HTML_LANG[lang], url: self,
  image: `${SITE}/img/thumbs/autismkin-${d.slug}-${lang}.jpg`, isAccessibleForFree: true, learningResourceType: "Guide",
  audience: { "@type": "Audience", audienceType: "Parents and caregivers of children with autism" },
  author: ORG, publisher: { ...ORG, logo: { "@type": "ImageObject", url: SITE + "/img/icon-512.png" } },
  encoding: { "@type": "MediaObject", contentUrl: SITE + pdf(lang), encodingFormat: "application/pdf" } })}
${ld(crumbs(lang, [[word(lang, "nav_home"), url(lang, "")], [g.lib, url(lang, "guides/")], [title, self]]))}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700${lang === "zh" ? "&family=Noto+Sans+SC:wght@400;700" : ""}&display=swap">
<style>${GUIDE_CSS}</style>
</head>
<body>
<header><div class="wrap"><a class="brand" href="${rel(lang, "")}" aria-label="Autism Kin Association">${MARK}<span>Autism Kin</span></a>
<nav aria-label="${esc(g.lib)}"><a href="${rel(lang, "course/")}">${esc(word(lang, "nav_course"))}</a><a href="${rel(lang, "guides/")}">${esc(g.lib)}</a><a href="${rel(lang, "visual-supports/")}">${esc(word(lang, "nav_builder"))}</a></nav></div></header>
<main class="wrap" id="top">
<p class="crumb"><a href="${rel(lang, "")}">${esc(word(lang, "nav_home"))}</a> / <a href="${rel(lang, "guides/")}">${esc(g.lib)}</a></p>
<div class="top"><div>
<p class="meta">${esc(word(lang, k + "_m"))}</p>
<h1>${esc(title)}</h1>
<p class="lede">${esc(desc)}</p>
<a class="btn" href="${pdf(lang)}" download>${esc(g.dl)} · ${esc(g.pages.replace("{n}", n))}</a>
<p class="alt">${esc(g.other)}:${LANGS.filter(l => l !== lang && d.pages[l]).map(l => ` <a href="${rel(l, dir)}" lang="${HTML_LANG[l]}" hreflang="${HTML_LANG[l]}">${LANG_NAME[l]}</a>`).join("")}</p>
<p class="note">${esc(g.free)}</p>
</div><img src="/img/thumbs/autismkin-${d.slug}-${lang}.jpg" alt="" width="340" height="440"></div>
<nav class="toc" aria-labelledby="toc-h"><h2 id="toc-h">${esc(g.inside)}</h2><ol>${secs.map(s => `<li><a href="#${s.id}">${esc(s.h)}</a></li>`).join("")}</ol></nav>
${secs.map(s => `<section aria-labelledby="${s.id}"><h2 id="${s.id}">${esc(s.h)}</h2>\n${s.ps.map(x => `<p>${esc(x)}</p>`).join("\n")}\n</section>`).join("\n")}
<div class="next"><h2>${esc(g.next)}</h2><p>${esc(word(lang, "c_lede"))}</p><a class="btn" href="${rel(lang, "course/")}">${esc(g.course)}</a> <p class="alt"><a href="${pdf(lang)}" download>${esc(g.dl)}</a> <a href="${rel(lang, "guides/")}">${esc(g.lib)}</a> <a href="#top">${esc(g.top)}</a></p></div>
</main>
<footer><div class="wrap">${esc(word(lang, "legal"))}<br>© 2026 Autism Kin Association · <a href="${rel(lang, "privacy/")}">${esc(word(lang, "nav_privacy"))}</a> · <a href="${rel(lang, "contact/")}">${esc(word(lang, "nav_contact"))}</a></div></footer>
</body>
</html>
`;
}
const guideUrls = [];
for (const d of DOCS) for (const lang of LANGS) if (d.pages[lang]) {
  out.set(path.join(ROOT, lang === "en" ? "" : lang, "guides", d.slug, "index.html"), guidePage(d, lang));
  guideUrls.push([d, lang]);
}

// Sitemap: every page in every language, then each guide's page, then the guide PDFs.
const today = new Date().toISOString().slice(0, 10);
const lastmod = f => { try { return execFileSync("git", ["log", "-1", "--format=%cs", "--", f], { cwd: ROOT }).toString().trim() || today; } catch (e) { return today; } };
const pdfs = fs.readdirSync(path.join(ROOT, "pdfs")).filter(f => f.endsWith(".pdf")).sort();
const lines = ['<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'];
const pageMod = lastmod("index.html");
const alts = (dir, has = () => true) => LANGS.filter(has).map(l => `<xhtml:link rel="alternate" hreflang="${HTML_LANG[l]}" href="${url(l, dir)}"/>`).join("");
for (const p of PAGES) for (const lang of LANGS)
  lines.push(`  <url><loc>${url(lang, p.dir)}</loc><lastmod>${pageMod}</lastmod>${alts(p.dir)}<priority>${p.id === "home" ? "1.0" : "0.9"}</priority></url>`);
for (const [d, lang] of guideUrls) { const dir = "guides/" + d.slug + "/";
  lines.push(`  <url><loc>${url(lang, dir)}</loc><lastmod>${[pageMod, lastmod(`listen/${d.slug}-${lang}.json`)].sort().pop()}</lastmod>${alts(dir, l => d.pages[l])}<priority>0.8</priority></url>`); }
for (const f of pdfs) lines.push(`  <url><loc>${SITE}/pdfs/${f}</loc><lastmod>${lastmod("pdfs/" + f)}</lastmod><priority>0.6</priority></url>`);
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
console.log(`Wrote ${made.length} pages, ${guideUrls.length} guide pages and sitemap.xml (${made.length + guideUrls.length + pdfs.length} addresses).`);
