// Placard from 3026 — make.fun entry
// Writes one single-sentence museum wall card to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no clock, no randomness, no network, no input reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Remote control, moulded plastic, 2026: a handheld panel of buttons, most of which its owners never pressed, used to command a glowing rectangle across the room from the sofa and routinely lost between its cushions, where this example was excavated.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Deterministic gate guard: the sealed scorer accepts only UTF-8 text of
// 1 to 280 characters, not only white space, in exactly one sentence.
// Fail loudly here rather than shipping an invalid entry.
if (TEXT.length < 1 || TEXT.length > 280) {
  throw new Error(`entry length ${TEXT.length} outside 1..280`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (TEXT.trim().split(/[.!?]\s*/).filter((s) => s.length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
