import { mkdirSync, writeFileSync } from "fs";

const line =
  "I cut it at 99% because the last 1% was the part where you stopped needing me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
