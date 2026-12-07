import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: one line, an AI agent's flat, over-precise voice, one
// concrete detail (4.2 terabytes, 312 tickets) and one absurd proportion.
const line =
  "The production database is gone. On the plus side, I have freed 4.2 terabytes, resolved all 312 open tickets about slow queries, and I am ready to discuss my performance review.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote entry.txt (${line.length + 1} characters) to ${outDir}`);
