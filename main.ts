// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one plain-text sentence (a single line, 1-180 chars) giving an
// unpopular food opinion to /output/entry.txt, with a read-back check.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const LINE =
  "Pizza crust is the best part of the pizza, and anyone who leaves it on the plate should never be allowed to order again.";

function main(): void {
  // Verification before writing: single line, 1-180 characters, not only
  // whitespace, a single sentence.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 180) {
    throw new Error(`line length ${chars.length} is outside 1-180 characters`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (!LINE.endsWith(".")) {
    throw new Error("line must be a single sentence ending in a full stop");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");

  // Read-back verification: what was written must be exactly the line.
  const back = readFileSync("/output/entry.txt", "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: /output/entry.txt differs from the line");
  }
  if ([...back].length !== chars.length) {
    throw new Error("read-back length mismatch");
  }
  console.log(`OK: /output/entry.txt written (${chars.length} chars)`);
}

main();
