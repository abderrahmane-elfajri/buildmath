import fs from "node:fs";
import path from "node:path";

function walk(dir) {
  let res = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (!['components', 'node_modules', 'graphify-out', 'scratch', 'dist', 'coverage', '.git', '.gemini'].includes(ent.name)) {
        res.push(...walk(full));
      }
    } else if (ent.name.endsWith('.html')) {
      res.push(full);
    }
  }
  return res;
}

const files = walk('.');
let imageIssues = [];

files.forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  const imgRegex = /<img\b([^>]*)>/gi;
  let m;
  while ((m = imgRegex.exec(html)) !== null) {
    const attrs = m[1];
    const srcMatch = attrs.match(/src=["']?([^"'>]+)/i);
    const altMatch = attrs.match(/alt=["']?([^"'>]*)/i);
    const widthMatch = attrs.match(/width=["']?([^"'>]+)/i);
    const heightMatch = attrs.match(/height=["']?([^"'>]+)/i);
    const ariaHidden = /aria-hidden=["']true["']/i.test(attrs);

    const src = srcMatch ? srcMatch[1] : 'unknown';
    const alt = altMatch ? altMatch[1] : null;
    const width = widthMatch ? widthMatch[1] : null;
    const height = heightMatch ? heightMatch[1] : null;

    if (!ariaHidden && (alt === null || alt.trim() === '')) {
      imageIssues.push({ file: f, src, issue: "Missing or empty alt on non-decorative <img>" });
    }
    if (!width || !height) {
      imageIssues.push({ file: f, src, issue: "Missing explicit width or height (CLS risk)" });
    }
  }
});

console.log("Image audit issues found (excluding aria-hidden='true'):", imageIssues.length);
imageIssues.forEach(i => console.log(`${i.file} [${i.src}]: ${i.issue}`));
