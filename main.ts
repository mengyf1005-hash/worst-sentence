// Worst sentence a reviewer could drop in a code review, as one line.
//
// The program takes no input, makes no network calls, and uses no random
// values. It simply creates the output folder if needed and writes the
// entry sentence to entry.txt inside it, with nothing after the final
// full stop — no newline, no extra spaces.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I deleted the whole function your new test is supposed to cover, and the test still passed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
