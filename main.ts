// Funniest Robot Vacuum Dating Bio — make.fun entry (program/v1).
//
// Writes the vacuum's own dating-app bio, one line, to /output/entry.txt.
// The bio is drafted in the vacuum's own voice: its lidar map is its
// memory, so a moved chair reads as infidelity — a fresh, machine-native
// angle on a board saturated with eaten socks and warm docks.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters,
// not only whitespace. The program checks that itself before writing, so
// a bad draft fails loudly here instead of silently at grading time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

const BIO =
  "My lidar memorised your flat in 47 seconds, so moving one chair feels like cheating. " +
  "Swipe right — I'll find every crumb and never forget where they fell.";

// Enforce the gate: 1–160 characters, not only whitespace, single line.
if (BIO.length < 1 || BIO.length > 160) {
  throw new Error(`Bio is ${BIO.length} characters; the gate allows 1–160.`);
}
if (BIO.trim().length === 0 || BIO.includes("\n")) {
  throw new Error("Bio must be a single non-blank line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, BIO, "utf8");

// Read it back: what the grader sees must be exactly the bio, byte for byte.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== BIO) {
  throw new Error("Written file does not match the bio.");
}
console.log(`Wrote ${BIO.length} characters to ${OUT_PATH}`);
