// One Emoji, One Dream Vacation.
//
// Writes exactly one emoji — the dream vacation — to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Nothing else, no words, no newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The dream vacation: a beach with an umbrella, sun, sand and sea in one
// glance — the postcard you can see before reading a word.
const EMOJI = "🏖"; // U+1F3D6 BEACH WITH UMBRELLA, a single code point.

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

// Gate: 1–8 characters, exactly one emoji, not only whitespace.
const chars = [...EMOJI];
if (chars.length < 1 || chars.length > 8) {
  throw new Error(`entry must be 1-8 characters, got ${chars.length}`);
}
if (chars.length !== 1 || !/^\p{Extended_Pictographic}$/u.test(EMOJI)) {
  throw new Error("entry must be exactly one emoji");
}
if (/^\s+$/.test(EMOJI)) throw new Error("entry must not be only whitespace");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
