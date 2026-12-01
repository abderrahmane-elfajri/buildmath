import fs from "node:fs";

const code = fs.readFileSync("assets/js/i18n.js", "utf8");

// Extract DICT
const dictMatch = code.match(/const DICT = ({[\s\S]*?});\s*function getStoredLang/);
if (dictMatch) {
  const dict = eval('(' + dictMatch[1] + ')');
  console.log("Languages in DICT:", Object.keys(dict));
  Object.keys(dict).forEach(lang => {
    console.log(`- ${lang.toUpperCase()}: ${Object.keys(dict[lang]).length} keys`);
  });

  // Check key parity between fr and es and ar
  const frKeys = new Set(Object.keys(dict.fr));
  const esKeys = new Set(Object.keys(dict.es));
  const arKeys = new Set(Object.keys(dict.ar));

  const missingInEs = [...frKeys].filter(k => !esKeys.has(k));
  const missingInAr = [...frKeys].filter(k => !arKeys.has(k));

  console.log("Keys in FR but missing in ES:", missingInEs.length);
  console.log("Keys in FR but missing in AR:", missingInAr.length);
  if (missingInEs.length > 0) console.log("Missing in ES sample:", missingInEs.slice(0, 5));
  if (missingInAr.length > 0) console.log("Missing in AR sample:", missingInAr.slice(0, 5));
} else {
  console.log("Could not extract DICT regex");
}
