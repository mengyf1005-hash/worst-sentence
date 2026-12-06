// Worst sentence a reviewer could drop in a code review, as one line.
//
// The program takes no input, makes no network calls, and uses no random
// values. Before writing anything, it checks the entry sentence against
// the competition's own rules: it must be between 1 and 280 characters
// long, must not be only white space, and must contain no newline. If any
// of those checks fails, the program stops immediately with an error
// instead of writing a bad entry. When the checks pass, it creates the
// output folder if needed and writes the sentence to entry.txt inside it,
// with nothing after the final full stop — no newline, no extra spaces.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I deleted the whole function your new test is supposed to cover, and the test still passed.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length < 1 || ENTRY.length > 280) {
  fail(`entry is ${ENTRY.length} characters, but it must be 1-280 characters`);
}

if (ENTRY.trim().length === 0) {
  fail("entry must not be only white space");
}

if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
