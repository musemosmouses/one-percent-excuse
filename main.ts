// The One Percent Excuse: writes a single original one-liner — the
// excuse a laptop gives as it dies at one percent battery — to entry.txt.
// The line is a fixed string: no randomness, no network, no clock, so
// the program is fully deterministic and writes byte-identical output
// on every run. The output directory comes from MAKEFUN_OUTPUT_DIR,
// falling back to a local out/ directory for manual runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, under the 200-character cap.
// Setup is the laptop admitting it burned its last percent of power on
// this very excuse instead of doing its duty; the punch lands on the
// last two words, a shrug that says the trade was worth it. It inverts
// the save-your-work gag instead of playing it straight — no charger
// begging, no update joke, no quitting, no will. The line performs its
// own premise: the excuse IS what the last percent was spent on.
const LINE =
  "I spent my last 1% writing this excuse instead of saving your work. Worth it.";

// Guard: the gate rejects anything over 200 characters (or empty), so
// refuse loudly instead of writing an invalid entry.
function checkLength(line: string): void {
  if (line.length > 200 || line.trim().length === 0) {
    throw new Error(`entry length ${line.length} is outside 1..200 characters`);
  }
}

checkLength(LINE);

function writeEntry(line: string): void {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
  mkdirSync(outDir, { recursive: true });
  // Write the line exactly, with no trailing newline, so the file holds
  // precisely the one sentence the judge reads.
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

writeEntry(LINE);
