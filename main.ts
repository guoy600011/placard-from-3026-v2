// Placard from 3026 — v2 entry.
// Writes one deadpan museum wall card (a single sentence) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The air fryer, a small oven with a drawer, sat on the counter beside the full-size oven it had replaced and was used most evenings to reheat chips that had already been cooked once.";

const count = [...ENTRY].length;
if (count < 1 || count > 280) {
  throw new Error(`entry is ${count} characters, must be 1-280`);
}
if (ENTRY.trim() !== ENTRY || /\n/.test(ENTRY)) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
