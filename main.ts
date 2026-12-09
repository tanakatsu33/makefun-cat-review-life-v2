import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The cat's review, in three beats. Joined with single spaces, these parts
// form the exact entry text.
const REVIEW_PARTS = [
  // The charge sheet: the human's life choices.
  "Answers email at 3 a.m. for people who'd replace him by lunch, paid $2,300 for a chair his spine hates, calls it ambition —",
  // The cat's rebuttal.
  "I nap 16 hours a day and I'm the lazy one?",
  // The verdict.
  "Two stars. The food saves him.",
];
const ENTRY_TEXT = REVIEW_PARTS.join(" ");
const MAX_ENTRY_CODE_POINTS = 199;

// program/v1 spec: one non-empty line, at most 199 characters (code points).
function validateEntry(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be a single line");
  }
  // Array.from counts Unicode code points, not UTF-16 units or UTF-8 bytes.
  const codePointCount = Array.from(entry).length;
  if (codePointCount > MAX_ENTRY_CODE_POINTS) {
    throw new Error(`entry is ${codePointCount} characters; max is ${MAX_ENTRY_CODE_POINTS}`);
  }
}

validateEntry(ENTRY_TEXT);

// MAKEFUN_OUTPUT_DIR allows local runs; unset or empty uses the judge's /output directory.
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
// Preserve the exact entry text: do not append a trailing newline.
writeFileSync(join(outputDirectory, "entry.txt"), ENTRY_TEXT, "utf8");
