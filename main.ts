// One Line: The Moon's Review of Earth — one line, at most 140 characters,
// in the Moon's voice after four billion years of watching. Writes the
// review to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "Four stars: I pull the tides and watch the lights blink on, yet the tenants just stare back and leave footprints without asking.";

// The gate only accepts 1–140 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting a bad line.
if (review.length < 1 || review.length > 140 || review.trim().length === 0) {
  throw new Error(`review is ${review.length} chars; the gate needs 1–140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
console.log(review);
