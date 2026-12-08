// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, checkable prediction to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PREDICTION =
  "By December 2027, AI agents will have moved $10 billion of Bitcoin into post-quantum addresses, turning the NSA's December 2026 warning into the largest wallet upgrade in crypto history.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PREDICTION + "\n", "utf8");
