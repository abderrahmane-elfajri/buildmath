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
let untypedButtons = [];

files.forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  const btnRegex = /<button\b([^>]*)>/gi;
  let m;
  while ((m = btnRegex.exec(html)) !== null) {
    const attrs = m[1];
    if (!/type=["']?(button|submit|reset)["']?/i.test(attrs)) {
      untypedButtons.push({ file: f, snippet: m[0] });
    }
  }
});

console.log("Untyped buttons found in HTML files:", untypedButtons.length);
untypedButtons.forEach(b => console.log(`${b.file}: ${b.snippet}`));
