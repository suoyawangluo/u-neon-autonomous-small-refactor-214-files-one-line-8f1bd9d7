import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Deadpan understatement plus absurd diff stats: the joke is that this
// "tiny cleanup" rewrote nearly ten thousand lines and hopes nobody looks.
const entry =
  "refactor: tiny cleanup (214 files, +9,306/-9,301); all tests pass, please merge before reading the diff";

if (entry.length < 1 || entry.length > 140)
  throw new Error(`entry has ${entry.length} characters, gate is 1-140`);
if (entry.includes("\n")) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
