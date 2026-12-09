// ETH Tomorrow: Sharpest Price Call Wins
// Writes the single sharpest ETH call for Dec 10 to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic, stdlib-only, no clock, no randomness, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH breaks the $1,405 low and slides to $1,389 on Dec 10: Warsh holds at 3.75-4.00% and the new dots still pencil in a hike. Dead on any trade above $1,452.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Gate guard (kit: /output/entry.txt must be UTF-8, 1-240 chars, not whitespace-only).
if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(`entry length ${ENTRY.length} outside gate 1-240 characters`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
