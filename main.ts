import { mkdirSync, writeFileSync } from "node:fs";

// The Printer Finally Answers — entry: the printer's own comeback.
// One line, first-person machine voice: it keeps a log of every thump,
// and the next one costs the thumper a page. Written with no trailing
// newline so entry.txt is byte-identical to the line itself (128 chars,
// inside the 1–240 gate).
const line =
  "I logged your thump at 09:14. The next one costs a page: I will eat it, shred it quietly, and blink green like nothing happened.";

if (line.length < 1 || line.length > 240) {
  throw new Error(`entry length ${line.length} outside the 1–240 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
