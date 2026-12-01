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
let issues = [];

files.forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  // Match all h1..h6
  const hRegex = /<h([1-6])\b[^>]*>(.*?)<\/h\1>/gis;
  let matches = [];
  let m;
  while ((m = hRegex.exec(html)) !== null) {
    matches.push({ level: parseInt(m[1], 10), text: m[2].replace(/<[^>]+>/g, '').trim() });
  }

  // Check h1 count
  const h1s = matches.filter(h => h.level === 1);
  if (h1s.length === 0) {
    issues.push({ file: f, issue: "Missing H1" });
  } else if (h1s.length > 1) {
    issues.push({ file: f, issue: `Multiple H1s (${h1s.length})` });
  }

  // Check level skipping (e.g. h1 followed directly by h3)
  for (let i = 0; i < matches.length - 1; i++) {
    const curr = matches[i].level;
    const next = matches[i + 1].level;
    if (next > curr + 1) {
      issues.push({ file: f, issue: `Skipped heading level: H${curr} -> H${next} ("${matches[i+1].text}")` });
    }
  }
});

console.log("Heading audit issues:", issues.length);
issues.forEach(i => console.log(`${i.file}: ${i.issue}`));
