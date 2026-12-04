import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm at one percent in the middle of your 9 a.m. interview with Ms. Patel, and I spent my last charge keeping your cat-video tab warm — good luck explaining the freeze with your hands.";

// Normalize: strip any stray CRs / trailing whitespace so the output is
// always exactly one clean line, even if the source string is edited later.
const OUT = LINE.replace(/\r/g, "").trimEnd();

// Gate: the competition requires exactly one line of 1-200 characters.
if (OUT.length < 1 || OUT.length > 200 || OUT.includes("\n")) {
  throw new Error(`entry line must be one line of 1-200 characters, got ${OUT.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), OUT + "\n", "utf8");
