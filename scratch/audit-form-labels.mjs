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
  const controlRegex = /<(input|select|textarea)\b([^>]*)>/gi;
  let match;
  while ((match = controlRegex.exec(html)) !== null) {
    const tag = match[1].toLowerCase();
    const attrs = match[2];
    const typeMatch = attrs.match(/type=["']?([^"' >]+)/i);
    const type = typeMatch ? typeMatch[1].toLowerCase() : (tag === 'select' ? 'select' : (tag === 'textarea' ? 'textarea' : 'text'));
    if (type === 'hidden' || type === 'submit' || type === 'button') continue;

    const idMatch = attrs.match(/id=["']?([^"' >]+)/i);
    const id = idMatch ? idMatch[1] : null;
    const ariaLabel = attrs.match(/aria-label=["']?([^"'>]+)/i);
    const ariaLabelledBy = attrs.match(/aria-labelledby=["']?([^"'>]+)/i);

    let hasForLabel = false;
    if (id) {
      const forRegex = new RegExp('<label\\b[^>]*\\bfor=["\']' + id + '["\']', 'i');
      hasForLabel = forRegex.test(html);
    }

    if (!hasForLabel && !ariaLabel && !ariaLabelledBy) {
      issues.push({ file: f, tag, id, type, snippet: match[0] });
    }
  }
});

console.log('Unlabeled Form Controls Found:', issues.length);
issues.forEach(i => console.log(JSON.stringify(i, null, 2)));
