import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

const EXCLUDED_DIRS = new Set([
  "components",
  "node_modules",
  "graphify-out",
  "scratch",
  "dist",
  "coverage"
]);

function walkHtml(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (EXCLUDED_DIRS.has(entry.name) || entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, acc);
    else if (entry.name.endsWith(".html")) acc.push(full);
  }
  return acc;
}

function resolveFromPage(pageFile, urlPath) {
  const clean = urlPath.split("?")[0].split("#")[0];
  if (!clean || clean.startsWith("http://") || clean.startsWith("https://") || clean.startsWith("mailto:")) {
    return "external";
  }
  if (clean.startsWith("/")) return null; // Root-relative paths break file:// viewing
  const candidate = path.resolve(path.dirname(pageFile), clean);
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  const indexCandidate = path.join(candidate, "index.html");
  if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) return indexCandidate;
  return null;
}

function resolveCanonicalPath(urlPath) {
  const clean = urlPath.split("?")[0].split("#")[0];
  if (!clean.startsWith("/")) return null;
  if (clean === "/") return path.join(ROOT, "index.html");
  const candidate = path.join(ROOT, clean.slice(1));
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  const indexCandidate = path.join(candidate, "index.html");
  if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) return indexCandidate;
  return null;
}

const htmlFiles = walkHtml(ROOT);
const titles = new Map();
const descriptions = new Map();
let linkCount = 0;
let imgCount = 0;

for (const file of htmlFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");

  // 1. Unique title & meta description
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  assert.ok(titleMatch && titleMatch[1].trim().length > 5, `Missing/short <title> in ${rel}`);
  assert.ok(!titles.has(titleMatch[1]), `Duplicate <title> "${titleMatch[1]}" in ${rel} and ${titles.get(titleMatch[1])}`);
  titles.set(titleMatch[1], rel);

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  assert.ok(descMatch && descMatch[1].trim().length > 20, `Missing/short meta description in ${rel}`);
  assert.ok(!descriptions.has(descMatch[1]), `Duplicate description in ${rel} and ${descriptions.get(descMatch[1])}`);
  descriptions.set(descMatch[1], rel);

  // 2. Exactly one H1
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  assert.equal(h1Matches.length, 1, `Expected exactly 1 <h1> in ${rel}, found ${h1Matches.length}`);

  // 3. Canonical URL & Brand consistency
  assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/buildmath\.site\//i, `Missing canonical in ${rel}`);
  assert.ok(!/measurenest/i.test(html), `Leftover old brand reference found in ${rel}`);

  // 4. JSON-LD syntax & no fake review/rating schema
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    const parsed = JSON.parse(m[1]);
    const serialized = JSON.stringify(parsed);
    assert.ok(
      !/\b(AggregateRating|UserReview|ReviewRating)\b|"@type"\s*:\s*"Review"|"review"\s*:/i.test(serialized),
      `Disallowed rating/review schema found in ${rel}`
    );
  }

  // 5. Image attributes & asset existence
  const imgTags = [...html.matchAll(/<img\s+([^>]+)>/gi)];
  for (const m of imgTags) {
    imgCount += 1;
    const attrs = m[1];
    assert.match(attrs, /\balt="/i, `Missing alt on <img> in ${rel}`);
    assert.match(attrs, /\bwidth="\d+"/i, `Missing width on <img> in ${rel}`);
    assert.match(attrs, /\bheight="\d+"/i, `Missing height on <img> in ${rel}`);
    const srcMatch = attrs.match(/\bsrc="([^"]+)"/i);
    assert.ok(srcMatch && resolveFromPage(file, srcMatch[1]), `Broken or non-relative <img src="${srcMatch?.[1]}"> in ${rel}`);
  }

  // 6. Internal href / src integrity (excluding <link rel="canonical"> & OG/Twitter URLs)
  const attrLinks = [...html.matchAll(/\b(href|src)="([^"]+)"/gi)];
  for (const m of attrLinks) {
    const val = m[2];
    if (val.startsWith("http://") || val.startsWith("https://") || val.startsWith("mailto:") || val.startsWith("#")) {
      continue;
    }
    linkCount += 1;
    assert.ok(resolveFromPage(file, val), `Broken or root-relative link "${val}" referenced in ${rel}`);
  }

  // 7. Calculator & guide page checks + heading hierarchy inside <main>
  const mainHtml = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i)?.[1] || html;
  const headingLevels = [...mainHtml.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  for (let i = 1; i < headingLevels.length; i += 1) {
    assert.ok(
      headingLevels[i] <= headingLevels[i - 1] + 1,
      `Skipped heading level h${headingLevels[i - 1]} -> h${headingLevels[i]} in ${rel}`
    );
  }

  if (/^calculators\/[^/]+\/index\.html$/.test(rel)) {
    assert.ok(html.includes('id="mn-calc-form"'), `Missing #mn-calc-form in ${rel}`);
    assert.ok(html.includes('id="mn-result-hero"'), `Missing #mn-result-hero in ${rel}`);
    assert.ok(html.includes('id="mn-calc-reset"'), `Missing #mn-calc-reset in ${rel}`);
    assert.ok(html.includes('id="mn-print-result"'), `Missing #mn-print-result in ${rel}`);
    assert.ok(html.includes('id="mn-share-result"'), `Missing #mn-share-result in ${rel}`);
    assert.ok(html.includes('id="mn-calc-schematic"'), `Missing #mn-calc-schematic in ${rel}`);
    assert.ok(html.includes('id="mn-unit-price"'), `Missing #mn-unit-price in ${rel}`);
    const formBlock = html.match(/<form id="mn-calc-form"[\s\S]*?<\/form>/i)?.[0] || "";
    assert.ok(!formBlock.includes("mn-ad-zone"), `Ad zone must never be inside calculator form in ${rel}`);
  }

  if (/^guides\/[^/]+\/index\.html$/.test(rel)) {
    assert.ok(html.includes('class="toc-box"'), `Missing .toc-box Table of Contents in ${rel}`);
    assert.ok(html.includes('class="faq-list"'), `Missing .faq-list FAQ section in ${rel}`);
  }

  // Language switcher (EN / FR / ES / AR) & Arabic font presence
  for (const code of ["en", "fr", "es", "ar"]) {
    assert.ok(html.includes(`data-lang-btn="${code}"`), `Missing data-lang-btn="${code}" in ${rel}`);
  }
  assert.ok(html.includes("Cairo"), `Missing Cairo Arabic font link in ${rel}`);
}

// 8. Sitemap verification
const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>https:\/\/buildmath\.site([^<]+)<\/loc>/gi)].map((m) => m[1]);
assert.equal(locs.length, 40, `Expected 40 URLs in sitemap.xml, got ${locs.length}`);
for (const loc of locs) {
  assert.ok(resolveCanonicalPath(loc), `Sitemap URL does not resolve locally: ${loc}`);
}

// 9. Config & ads.txt safety check
const configJs = fs.readFileSync(path.join(ROOT, "assets", "js", "config.js"), "utf8");
assert.ok(configJs.includes("adsEnabled: false"), "adsEnabled must default to false in config.js");
assert.ok(!/adsensePublisherId:\s*"ca-pub-(?:X+|0{6,}|123456)/i.test(configJs), "No placeholder ca-pub digits should appear in config.js");
assert.match(configJs, /adsensePublisherId:\s*"(?:ca-pub-\d{16})?"/, "adsensePublisherId must be empty or a valid 16-digit ca-pub ID");
assert.ok(!/G-[A-Z0-9]{6,}"/.test(configJs) || configJs.includes('ga4MeasurementId: ""'), "GA4 ID must remain empty placeholder in config.js");

const adsTxt = fs.readFileSync(path.join(ROOT, "ads.txt"), "utf8");
assert.ok(!/^[^#]*pub-(?:X+|0{6,}|123456)/im.test(adsTxt), "ads.txt must not contain placeholder publisher IDs");
assert.match(adsTxt, /^google\.com,\s*pub-\d{16},\s*DIRECT,\s*f08c47fec0942fa0\s*$/m, "ads.txt must contain a valid Google AdSense record");

// 10. RTL CSS & localization engine sanity check
const baseCss = fs.readFileSync(path.join(ROOT, "assets", "css", "base.css"), "utf8");
const compCss = fs.readFileSync(path.join(ROOT, "assets", "css", "components.css"), "utf8");
const calcCss = fs.readFileSync(path.join(ROOT, "assets", "css", "calculator.css"), "utf8");
assert.ok(baseCss.includes('html[dir="rtl"]') && baseCss.includes("padding-inline-start"), "Missing RTL logical rules in base.css");
assert.ok(!/border-left(-color)?:/i.test(compCss) && compCss.includes("border-inline-start"), "components.css must use border-inline-start");
assert.ok(!/border-left:/i.test(calcCss) && calcCss.includes("border-inline-start") && calcCss.includes("text-align: end"), "calculator.css must use logical RTL properties");
const i18nJs = fs.readFileSync(path.join(ROOT, "assets", "js", "i18n.js"), "utf8");
assert.ok(i18nJs.includes('"ar"') && i18nJs.includes("dir = safeLang === \"ar\" ? \"rtl\" : \"ltr\""), "i18n.js must support ar and RTL switching");

console.log(`Site QA passed: ${htmlFiles.length} HTML pages, ${linkCount} internal links/assets, ${imgCount} images, ${locs.length} sitemap URLs, and RTL/i18n wiring verified.`);
