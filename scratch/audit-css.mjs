import fs from "node:fs";
import path from "node:path";

const cssFiles = fs.readdirSync("assets/css").filter(f => f.endsWith(".css"));
let cssErrors = [];

cssFiles.forEach(file => {
  const content = fs.readFileSync(path.join("assets/css", file), "utf8");
  // Check open/close braces
  let openBraces = 0;
  let inComment = false;
  let inString = false;
  let strChar = null;

  for (let i = 0; i < content.length; i++) {
    const ch = content[i];
    const next = content[i+1];

    if (!inString && !inComment && ch === '/' && next === '*') {
      inComment = true;
      i++;
      continue;
    }
    if (inComment && ch === '*' && next === '/') {
      inComment = false;
      i++;
      continue;
    }
    if (inComment) continue;

    if (!inString && (ch === '"' || ch === "'")) {
      inString = true;
      strChar = ch;
      continue;
    }
    if (inString && ch === strChar && content[i-1] !== '\\') {
      inString = false;
      strChar = null;
      continue;
    }
    if (inString) continue;

    if (ch === '{') openBraces++;
    if (ch === '}') openBraces--;

    if (openBraces < 0) {
      cssErrors.push({ file, pos: i, error: "Unexpected closing brace '}'" });
      break;
    }
  }

  if (openBraces !== 0) {
    cssErrors.push({ file, error: `Unbalanced braces: ${openBraces} unclosed '{'` });
  }
  if (inComment) {
    cssErrors.push({ file, error: "Unclosed comment '/*'" });
  }
});

console.log("CSS Syntax check completed. Errors found:", cssErrors.length);
cssErrors.forEach(e => console.log(e));
