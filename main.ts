import { mkdirSync, writeFileSync } from "node:fs";

// Toddler's One-Line Negotiation.
// Writes the entry (one line, at most 120 characters) to
// /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt when set.
const line: string =
  "One more story, no broccoli, and I will go to bed like a tiny CEO who just lost the merger.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
console.log(line);
