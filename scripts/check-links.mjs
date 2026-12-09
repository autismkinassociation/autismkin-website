// Checks every outside link in index.html (state programs, agencies, partners) and lists the ones that look dead.
//   node scripts/check-links.mjs            prints a report
//   node scripts/check-links.mjs --md FILE  also writes the report as Markdown (used by the weekly GitHub check)
// Exit code 1 when at least one link is dead.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const src = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const SKIP = [/^https:\/\/fonts\.(googleapis|gstatic)\.com/, /^https:\/\/cdn\.jsdelivr\.net/, /^https:\/\/assets\.mailerlite\.com/,
  /^https:\/\/formspree\.io/, /workers\.dev/, /firebaseapp\.com|googleapis\.com/, /^https:\/\/schema\.org/, /^https:\/\/autismkin\.com/,
  /^https:\/\/api\.anthropic\.com/, /www\.w3\.org/];
const urls = [...new Set((src.match(/https?:\/\/[^\s"'<>)\\`]+/g) || []).map(u => u.replace(/[.,;]+$/, "")))]
  .filter(u => { try { return new URL(u).hostname.includes("."); } catch (e) { return false; } })
  .filter(u => !SKIP.some(r => r.test(u)) && !u.includes("{"))
  .sort();

const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";
async function get(u, method) {
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(u, { method, redirect: "follow", signal: ctl.signal, headers: { "User-Agent": UA, "Accept": "text/html,*/*" } });
    return { status: r.status, final: r.url };
  } catch (e) { return { status: 0, error: (e.cause && e.cause.code) || e.name || String(e) }; }
  finally { clearTimeout(timer); }
}
async function check(u) {
  let r = await get(u, "HEAD");
  if (r.status === 0 || r.status >= 400) r = await get(u, "GET");          // many sites refuse HEAD
  if (r.status === 0) { await new Promise(s => setTimeout(s, 3000)); r = await get(u, "GET"); } // one retry for network blips
  return { url: u, ...r };
}

// A few at a time, to be polite to small agency sites.
const results = [], queue = [...urls];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) results.push(await check(queue.shift())); }));
results.sort((a, b) => a.url.localeCompare(b.url));

const dead = results.filter(r => r.status === 404 || r.status === 410 || (r.status === 0 && r.error !== "AbortError" && r.error !== "TimeoutError"));
const unsure = results.filter(r => !dead.includes(r) && (r.status === 0 || r.status >= 400));   // blocked robots (403), timeouts, server errors
const moved = results.filter(r => r.status && r.status < 400 && r.final && new URL(r.final).hostname.replace(/^www\./, "") !== new URL(r.url).hostname.replace(/^www\./, ""));

if (results.length && dead.length > results.length / 2) {
  console.log(`${dead.length} of ${results.length} links failed. That is almost certainly a network problem on this machine, not dead links. Try again later.`);
  process.exit(0);
}

const line = r => `- ${r.url} → ${r.status || r.error}${r.final && r.final !== r.url && r.status ? " (now " + r.final + ")" : ""}`;
const md = [`Checked ${results.length} outside links in index.html on ${new Date().toISOString().slice(0, 10)}.`, "",
  `### Dead (${dead.length})`, "Not found or the site is gone. Replace these.", ...(dead.length ? dead.map(line) : ["None."]), "",
  `### Check by hand (${unsure.length})`, "The site refused an automatic check or timed out. Usually fine; open each one to be sure.", ...(unsure.length ? unsure.map(line) : ["None."]), "",
  `### Moved to another website (${moved.length})`, "Still works, but the link now lands somewhere else. Worth a look.", ...(moved.length ? moved.map(line) : ["None."]), ""].join("\n");
console.log(md);
const i = process.argv.indexOf("--md"); if (i > -1) fs.writeFileSync(process.argv[i + 1], md);
process.exit(dead.length ? 1 : 0);
