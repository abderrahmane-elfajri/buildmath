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
let brokenAnchors = [];

files.forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  // Collect all IDs
  const idRegex = /\bid=["']?([^"'\s>]+)/gi;
  const ids = new Set();
  let m;
  while ((m = idRegex.exec(html)) !== null) {
    ids.add(m[1]);
  }

  // Find all in-page hash links: href="#..."
  const hashRegex = /<a\b[^>]*\bhref=["']#([^"']+)["']/gi;
  while ((m = hashRegex.exec(html)) !== null) {
    const targetId = m[1];
    if (!ids.has(targetId)) {
      brokenAnchors.push({ file: f, targetId });
    }
  }
});

console.log("Broken in-page anchor links found:", brokenAnchors.length);
brokenAnchors.forEach(b => console.log(`${b.file}: #${b.targetId}`));
