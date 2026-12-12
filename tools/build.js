#!/usr/bin/env node
// Builds a copy of the site for every public page and language, so each has its own address
// that search engines can list: /about/, /es/about/, /zh/faq/ ... It also writes sitemap.xml and
// stamps the asset links with a version, so visitors' browsers fetch new styles and code after a change.
//
// index.html (the English home page) and the files in assets/ are the ones to edit.
// After any change to them, run from the repository root:
//
//   node tools/build.js
//
// and commit what it writes. Every other index.html (about/, es/, zh/ ...) is made by this script.
// No packages are needed: only Node.js.

"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://autismkin.com";
const LANGS = ["en", "es", "zh"];
const PAGES = ["home", "about", "course", "resources", "faq", "contact", "donate", "privacy"];
const HTML_LANG = {en: "en", es: "es", zh: "zh-Hans"};
const OG_LOCALE = {en: "en_US", es: "es_US", zh: "zh_CN"};
const LANG_NAMES = {en: "English", es: "Español", zh: "中文"};
// Each page's description for search results: a key in T, or the lede of the FAQ or privacy policy.
const DESC = {home: "h_lede", about: "a_p1", course: "c_lede", resources: "r_lede", contact: "ct_lede", donate: "dn_lede"};

const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { const p = path.join(ROOT, f); fs.mkdirSync(path.dirname(p), {recursive: true}); fs.writeFileSync(p, s); };
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Read a `var NAME = {...};` data block out of a script without running the rest of it.
function data(src, name){
  const start = src.indexOf("var " + name + " = ");
  if (start < 0) throw new Error("Could not find " + name);
  const from = start + ("var " + name + " = ").length;
  // The block ends on the first line that starts with its closing bracket and ends with a semicolon.
  const m = src.slice(from).match(/\n[\]}][^\n]*;/);
  if (!m) throw new Error("Could not find the end of " + name);
  const body = src.slice(from, from + m.index + m[0].length - 1);
  return vm.runInNewContext("(" + body + ")");
}
function replaceOnce(s, find, repl, what){
  const n = typeof find === "string" ? s.split(find).length - 1 : (s.match(new RegExp(find.source, "g")) || []).length;
  if (n !== 1) throw new Error("index.html: expected one " + what + ", found " + n);
  return s.replace(find, repl);
}

// 1. Version the asset links in index.html from the files' contents.
let source = read("index.html");
for (const f of ["site.css", "app.js", "course.js"]){
  const v = crypto.createHash("sha256").update(read("assets/" + f)).digest("hex").slice(0, 10);
  source = replaceOnce(source, new RegExp('assets/' + f.replace(".", "\\.") + '\\?v=[0-9a-z]+'), "assets/" + f + "?v=" + v, f + " link");
}

const app = read("assets/app.js"), course = read("assets/course.js");
const T = data(app, "T"), DOCS = data(app, "DOCS"), PRIVACY = data(app, "PRIVACY"), FAQ = data(course, "FAQ");
const t = (l, k) => (T[l] && T[l][k]) || T.en[k] || "";
const url = (l, p) => "/" + (l === "en" ? "" : l + "/") + (p === "home" ? "" : p + "/");
// Text in the page's language, and links to the other public pages in that language.
const fillText = (s, l) => s.replace(/(<(\w+)\b[^>]*\sdata-t="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, open, tag, key, text, close) => open + esc(t(l, key)) + close);
const fillLinks = (s, l) => s.replace(/<a\b[^>]*\sdata-nav="(\w+)"[^>]*>/g, (m, id) => PAGES.includes(id) ? m.replace(/href="[^"]*"/, 'href="' + url(l, id) + '"') : m);
source = fillLinks(fillText(source, "en"), "en");
write("index.html", source);
const title = (l, p) => p === "home" ? "Autism Kin" : t(l, "nav_" + p) + " | Autism Kin";
function description(l, p){
  if (p === "faq") return (FAQ[l] || FAQ.en).lede;
  if (p === "privacy") return (PRIVACY[l] || PRIVACY.en).lede;
  return t(l, DESC[p]);
}

// Content the page draws with script, written out ahead so it is in the page for search engines.
function shelf(l){
  return DOCS.map(d => {
    const key = "d_" + d.slug.replace(/-/g, "_");
    const links = LANGS.map(x => {
      const n = d.pages[x], pages = n === 1 ? t(l, "pages_1") : t(l, "pages_n").replace("{n}", n), file = "autismkin-" + d.slug + "-" + x + ".pdf";
      return '<a href="/pdfs/' + file + '" download data-file="' + file + '" lang="' + x + '"><span>' + LANG_NAMES[x] + "</span><small>" + esc(pages) + "</small></a>";
    }).join("");
    return '<article class="doc"><div class="doc-icon" aria-hidden="true"><img src="/img/thumbs/autismkin-' + d.slug + "-" + l + '.jpg" alt="" loading="lazy" width="340" height="440"></div>' +
      '<div><p class="meta">' + esc(t(l, key + "_m")) + "</p><h2>" + esc(t(l, key + "_t")) + '</h2><p class="desc">' + esc(t(l, key + "_d")) + "</p></div>" +
      '<div class="dl"><span>' + esc(t(l, "dl_label")) + "</span>" + links + "</div></article>";
  }).join("");
}
function faq(l){
  const c = FAQ[l] || FAQ.en;
  return '<div class="page-head"><h1 tabindex="-1">' + esc(c.title) + "</h1><p>" + esc(c.lede) + '</p></div><div class="faq-list">' +
    c.items.map(it => "<details><summary>" + esc(it[0]) + "</summary><p>" + esc(it[1]) + "</p></details>").join("") +
    '</div><p class="faq-more"><span>' + esc(c.more) + '</span> <a class="text-link" href="' + url(l, "contact") + '" data-nav="contact">' + esc(c.more_link) + "</a></p>";
}
function policy(l){
  const c = PRIVACY[l] || PRIVACY.en;
  return '<h1 tabindex="-1">' + esc(c.title) + '</h1><p class="updated">' + esc(c.updated) + '</p><p class="lede-p">' + esc(c.lede) + "</p>" +
    c.s.map(s => "<section><h2>" + esc(s[0]) + "</h2>" + s[1].map(p => "<p>" + esc(p) + "</p>").join("") + "</section>").join("");
}

// 2. One page per language and address.
const NOTE = "<!-- Made by tools/build.js from index.html. Do not edit this copy: edit index.html or assets/, then run node tools/build.js -->\n";
let made = 0;
for (const l of LANGS) for (const p of PAGES){
  if (l === "en" && p === "home") continue; // index.html itself
  const full = SITE + url(l, p), ttl = title(l, p), desc = description(l, p);
  let s = source;
  s = s.replace(/^<!doctype html>\n/i, m => m + NOTE);
  s = replaceOnce(s, '<html lang="en">', '<html lang="' + HTML_LANG[l] + '">', "html tag");
  s = replaceOnce(s, "<title>Autism Kin</title>", "<title>" + esc(ttl) + "</title>", "title");
  s = replaceOnce(s, /<meta name="description" content="[^"]*">/, '<meta name="description" content="' + esc(desc) + '">', "description");
  s = replaceOnce(s, /<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + esc(ttl) + '">', "og:title");
  s = replaceOnce(s, /<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + esc(desc) + '">', "og:description");
  s = replaceOnce(s, /<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + full + '">', "og:url");
  s = replaceOnce(s, /<meta property="og:locale" content="[^"]*">/, '<meta property="og:locale" content="' + OG_LOCALE[l] + '">', "og:locale");
  s = replaceOnce(s, /<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + full + '">', "canonical");
  for (const x of LANGS) s = replaceOnce(s, new RegExp('<link rel="alternate" hreflang="' + HTML_LANG[x] + '" href="[^"]*">'), '<link rel="alternate" hreflang="' + HTML_LANG[x] + '" href="' + SITE + url(x, p) + '">', "hreflang " + x);
  s = replaceOnce(s, /<link rel="alternate" hreflang="x-default" href="[^"]*">/, '<link rel="alternate" hreflang="x-default" href="' + SITE + url("en", p) + '">', "hreflang x-default");
  if (l === "zh") s = replaceOnce(s, /<link rel="stylesheet" id="font-zh" data-href="([^"]*)">/, '<link rel="stylesheet" id="font-zh" data-href="$1" href="$1">', "Chinese font");
  // These copies live in folders, so their links to files must start at the site root.
  s = s.replace(/(href|src)="(assets|img|pdfs)\//g, '$1="/$2/');
  s = fillLinks(fillText(s, l), l);
  // Show this page, hide the home page.
  s = replaceOnce(s, 'data-page="home">', 'data-page="home" hidden>', "home page block");
  s = replaceOnce(s, new RegExp('(data-page="' + p + '") hidden>'), "$1>", p + " page block");
  s = s.replace(/(<button type="button" data-lang="(\w+)" aria-pressed=")(true|false)"/g, (m, a, x) => a + (x === l) + '"');
  // The first link to the page is the one in the main menu.
  if (p !== "home") s = s.replace(new RegExp('(<a href="[^"]*" data-nav="' + p + '")'), '$1 aria-current="page"');
  if (p === "resources") s = replaceOnce(s, '<section class="shelf" id="shelf" aria-label="Downloads"></section>', '<section class="shelf" id="shelf" aria-label="Downloads">' + shelf(l) + "</section>", "shelf");
  if (p === "faq") s = replaceOnce(s, '<div id="faq-root"></div>', '<div id="faq-root">' + faq(l) + "</div>", "FAQ");
  if (p === "privacy") s = replaceOnce(s, '<article class="policy" id="policy-root"></article>', '<article class="policy" id="policy-root">' + policy(l) + "</article>", "policy");
  write(path.join(l === "en" ? "" : l, p === "home" ? "" : p, "index.html"), s);
  made++;
}

// 3. sitemap.xml: every page, with its other languages, and every guide.
const alt = p => LANGS.map(x => '<xhtml:link rel="alternate" hreflang="' + HTML_LANG[x] + '" href="' + SITE + url(x, p) + '"/>').join("") +
  '<xhtml:link rel="alternate" hreflang="x-default" href="' + SITE + url("en", p) + '"/>';
const pdfs = fs.readdirSync(path.join(ROOT, "pdfs")).filter(f => f.endsWith(".pdf")).sort();
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  LANGS.flatMap(l => PAGES.map(p => "<url><loc>" + SITE + url(l, p) + "</loc>" + alt(p) + "</url>")).join("\n") + "\n" +
  pdfs.map(f => "<url><loc>" + SITE + "/pdfs/" + f + "</loc></url>").join("\n") + "\n</urlset>\n";
write("sitemap.xml", sitemap);

console.log("Built " + made + " pages, plus sitemap.xml with " + (LANGS.length * PAGES.length) + " pages and " + pdfs.length + " guides.");
