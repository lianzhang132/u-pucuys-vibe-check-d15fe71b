import { mkdirSync, writeFileSync } from "node:fs";

// Vibe Check: one funny, specific sentence, 1-199 chars, written to /output/entry.txt.
const line =
  "My codebase gives off the vibe of a garage where every tool was bought for one job, used once, and now lives in a drawer labeled 'definitely useful someday.'";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
