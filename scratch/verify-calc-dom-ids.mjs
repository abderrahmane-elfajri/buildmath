import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = "c:/Users/abdoa/OneDrive/Desktop/randem/ads web site (calculate)";
const calculators = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "calculators.json"), "utf8"));

for (const calc of calculators) {
  const html = fs.readFileSync(path.join(ROOT, "calculators", calc.slug, "index.html"), "utf8");
  const js = fs.readFileSync(path.join(ROOT, "assets", "js", "calculators", `${calc.slug}.js`), "utf8");

  // Check all numVal/strVal/boolVal IDs exist as id="..." in the calculator HTML
  const idRefs = [...js.matchAll(/(?:numVal|strVal|boolVal)\("([^"]+)"\)/g)].map((m) => m[1]);
  for (const id of idRefs) {
    assert.ok(html.includes(`id="${id}"`), `Missing input id="${id}" in calculators/${calc.slug}/index.html`);
  }

  // Check unit-label keys referenced in unitLabels exist in data-unit-label="..." in HTML (skip dynamic zone rows)
  if (calc.slug !== "room-area-calculator") {
    const unitKeys = [...js.matchAll(/imperial:\s*\{([^}]+)\}/g)]
      .flatMap((m) => [...m[1].matchAll(/([a-zA-Z0-9_-]+)\s*:/g)].map((k) => k[1]))
      .filter((k) => k !== "shape" && k !== "coats" && k !== "doors" && k !== "windows" && k !== "quantity");
    // Filter only unitLabels keys
    const unitLabelBlock = js.match(/unitLabels:\s*\{[\s\S]*?imperial:\s*\{([^}]+)\}/)?.[1] || "";
    const labels = [...unitLabelBlock.matchAll(/([a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]);
    for (const lbl of labels) {
      assert.ok(
        html.includes(`data-unit-label="${lbl}"`),
        `Missing data-unit-label="${lbl}" in calculators/${calc.slug}/index.html`
      );
    }
    void unitKeys;
  }
}

console.log(`DOM ID & unit-label wiring verified across all ${calculators.length} calculator HTML/JS pairs.`);
