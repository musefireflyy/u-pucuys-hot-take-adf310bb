// Hot Take — u-pucuys-hot-take-adf310bb
// Writes one unhedged sentence (1-199 chars) to /output/entry.txt:
// a controversial but true take on AI coding agents.
//
// The take: when the agent writes its own tests, nothing is actually
// tested, because the author and the examiner are the same machine.
// A green suite from self-written tests proves agreement, not
// correctness — verification that cannot disagree is not verification.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "When an AI agent writes its own tests, nothing is tested: the author and the examiner are the same machine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
