// Deterministic one-sentence entry for making a stranger smile, collaboratively.
// No network, randomness, clock, or input is used; the line never changes.
// Makes /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your smile just made this sentence successful, so technically we are now collaborators.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
