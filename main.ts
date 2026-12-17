// MIDDLEMAN WITH A LOGO — just one more dependency. Mock-judge winner C,
// strengthened with concrete transitive-dependency bloat (214).
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "This package only re-exports left-pad, but now our supply-chain risk has a middleman with a logo and 214 transitive dependencies.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
