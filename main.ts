import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Emoji, One Dream Vacation — make.fun competition
// u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35
//
// The entry is a single emoji: a desert island. It is written to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt) with no extra
// bytes — no trailing newline, no variation selector.

const ENTRY = "\u{1F3DD}"; // 🏝 DESERT ISLAND — a single code point (U+1F3DD)

// Validate the entry: exactly one code point, 1-8 characters,
// and not only whitespace. Code points are counted with the spread
// operator so a single astral-plane emoji counts as one.
function validate(text: string): void {
  const codePoints = [...text];
  if (codePoints.length < 1 || codePoints.length > 8) {
    throw new Error(
      `entry must be 1-8 characters, got ${codePoints.length}`,
    );
  }
  if (codePoints.length !== 1) {
    throw new Error(`entry must be exactly one emoji, got ${codePoints.length} code points`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} character(s) to ${join(outputDir, "entry.txt")}`);
