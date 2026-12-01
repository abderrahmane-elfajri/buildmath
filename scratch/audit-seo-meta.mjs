import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

function decode(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&rarr;/g, "→")
    .replace(/&harr;/g, "↔");
}

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["components", "node_modules", "graphify-out", "scratch", "dist", "coverage", ".git"].includes(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, acc);
    else if (ent.name.endsWith(".html")) acc.push(full);
  }
  return acc;
}

const files = walk(".");
let longTitles = 0;
let outOfRangeDescs = 0;

for (const f of files) {
  const html = fs.readFileSync(f, "utf8");
  const title = decode(html.match(/<title>([^<]+)<\/title>/i)?.[1] || "");
  const desc = decode(html.match(/<meta\s+name="description"\s+content="([^"]+)"/i)?.[1] || "");
  if (title.length > 60) {
    longTitles += 1;
    console.log("Title > 60 chars:", title.length, f, "->", title);
  }
  if (desc.length < 130 || desc.length > 155) {
    outOfRangeDescs += 1;
    console.log("Description outside 130-155:", desc.length, f);
  }
}

console.log(`SEO Meta audit: ${files.length} pages | Titles > 60: ${longTitles} | Descs outside 130-155: ${outOfRangeDescs}`);
assert.equal(longTitles, 0);
assert.equal(outOfRangeDescs, 0);
