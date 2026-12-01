import fs from "node:fs";

const code = fs.readFileSync("assets/js/calc-diagrams.js", "utf8");

const windowMock = {};
let currentContainer = { innerHTML: "" };
const documentMock = {
  getElementById: (id) => (id === "mn-calc-schematic" ? currentContainer : null),
  querySelector: () => ({ value: "10" })
};

const fn = new Function("window", "document", code);
fn(windowMock, documentMock);

const slugs = [
  'tile-calculator',
  'paint-calculator',
  'flooring-calculator',
  'concrete-calculator',
  'wallpaper-calculator',
  'gravel-calculator',
  'mulch-calculator',
  'room-area-calculator',
  'square-feet-to-square-meters',
  'cubic-yard-calculator',
  'siding-calculator',
  'insulation-calculator'
];

let allPassed = true;

slugs.forEach((slug) => {
  [
    { name: "zeros", vals: { length: 0, width: 0, depth: 0, thickness: 0, "wall-length": 0, "wall-height": 0, "room-length": 0, "room-width": 0 } },
    { name: "normal", vals: { length: 15, width: 12, depth: 4, thickness: 4, "wall-length": 14, "wall-height": 9, "room-length": 16, "room-width": 14 } },
    { name: "extreme high", vals: { length: 99999, width: 99999, depth: 9999, thickness: 999 } }
  ].forEach((testCase) => {
    ["imperial", "metric"].forEach((unit) => {
      currentContainer = { innerHTML: "" };
      const ctx = {
        slug,
        unitSystem: unit,
        numVal: (key) => (testCase.vals[key] !== undefined ? testCase.vals[key] : 10),
        strVal: (key) => "slab"
      };
      try {
        windowMock.BuildMathDiagrams.render(ctx);
        const svg = currentContainer.innerHTML;
        if (!svg.includes("<svg") || svg.includes("NaN") || svg.includes("Infinity")) {
          console.error(`FAIL: ${slug} [${testCase.name}, ${unit}] produced invalid SVG:`, svg);
          allPassed = false;
        }
      } catch (err) {
        console.error(`ERROR: ${slug} [${testCase.name}, ${unit}] threw:`, err);
        allPassed = false;
      }
    });
  });
});

if (allPassed) {
  console.log(`PASS: All 12 real calculator diagrams verified under normal, zero, and extreme parameters (${slugs.length * 3 * 2} cases).`);
}
