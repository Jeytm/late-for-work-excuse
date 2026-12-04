import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my cat walked across my laptop and emailed HR my resignation, so I spent the morning unsending it.";

// Gate guard: the sealed scorer only accepts 1–120 chars, one line, non-blank.
if (line.length < 1 || line.length > 120 || line.includes("\n") || !line.trim()) {
  throw new Error(`Entry fails the gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} chars to /output/entry.txt`);
