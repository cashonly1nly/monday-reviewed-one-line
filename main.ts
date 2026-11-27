import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// monday-reviewed-one-line — a one-line review of my own Monday:
// a one-star review, with the punchline landing on the printer.
// Entry (127 chars): I gave my Monday one star: the standup ran long,
// the coffee ran out, and the printer jammed on the only page I
// actually needed.
// The joke turns on concrete Monday details — the standup, the coffee,
// the printer — and lands the laugh in the last few words: of all the
// pages to jam on, it picked the only one that mattered. No setup
// paragraph, one reading, fresh wording.
// Deterministic: the same line every run, no randomness, no network.
const ENTRY_LINE =
  "I gave my Monday one star: the standup ran long, the coffee ran out, and the printer jammed on the only page I actually needed.";

// Guard: the entry must stay a single line within 1 to 199 characters,
// and not only white space (the gate refuses a white-space-only entry).
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 199 ||
  ENTRY_LINE.includes("\n") ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error("entry line must be one line of 1 to 199 characters");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");

// Guard the artifact the gate actually reads, not just the constant:
// the file carries the line plus one trailing newline, so it must still
// be within 1 to 199 characters once written.
const written = readFileSync(outPath, "utf8");
if (written.length < 1 || written.length > 199) {
  throw new Error("written entry.txt must be 1 to 199 characters");
}
