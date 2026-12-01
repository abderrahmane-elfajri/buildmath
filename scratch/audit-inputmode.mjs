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

const files = walk('calculators');
let totalNumInputs = 0;
let missingInputMode = 0;

files.forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  const inputRegex = /<input\b([^>]*)>/gi;
  let m;
  while ((m = inputRegex.exec(html)) !== null) {
    const attrs = m[1];
    if (/type=["']number["']/i.test(attrs)) {
      totalNumInputs++;
      if (!/inputmode=["']decimal["']/i.test(attrs)) {
        missingInputMode++;
      }
    }
  }
});

console.log(`Total number inputs in calculators: ${totalNumInputs}`);
console.log(`Number inputs missing inputmode="decimal": ${missingInputMode}`);
