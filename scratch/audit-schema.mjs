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
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (ldMatches.length === 0) {
    issues.push({ file: f, issue: "Missing JSON-LD schema script" });
    return;
  }
  for (const m of ldMatches) {
    let parsed;
    try {
      parsed = JSON.parse(m[1]);
    } catch (err) {
      issues.push({ file: f, issue: "Invalid JSON-LD syntax: " + err.message });
      continue;
    }
    if (!parsed['@context'] || !parsed['@graph'] || !Array.isArray(parsed['@graph'])) {
      issues.push({ file: f, issue: "JSON-LD missing @context or @graph array" });
      continue;
    }
    for (const node of parsed['@graph']) {
      const type = node['@type'];
      if (!type) {
        issues.push({ file: f, issue: "Node missing @type: " + JSON.stringify(node) });
      }
      if (type === 'WebApplication') {
        if (!node.name || !node.operatingSystem || !node.applicationCategory) {
          issues.push({ file: f, issue: `WebApplication missing required field: name/operatingSystem/applicationCategory` });
        }
      }
      if (type === 'Article') {
        if (!node.headline || !node.author || !node.publisher || !node.datePublished) {
          issues.push({ file: f, issue: `Article missing required field: headline/author/publisher/datePublished` });
        }
      }
      if (type === 'BreadcrumbList') {
        if (!node.itemListElement || !Array.isArray(node.itemListElement) || node.itemListElement.length === 0) {
          issues.push({ file: f, issue: `BreadcrumbList missing or empty itemListElement` });
        }
      }
    }
  }
});

console.log("Schema audit completed. Issues found:", issues.length);
issues.forEach(i => console.log(`${i.file}: ${i.issue}`));
