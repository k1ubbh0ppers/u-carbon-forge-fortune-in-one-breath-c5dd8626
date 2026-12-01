// One breath, one fortune.
//
// This entry produces a single fortune-cookie line for someone living
// in 2026 and saves it as entry.txt. Before anything is written, the
// line is measured against the competition gate: it must run between
// 1 and 80 characters, hold more than blank space, and stay on one
// line.
//
// The line itself is a gentle nudge: set the phone aside tonight,
// because tomorrow has already kept a chair for you.

import * as fs from "node:fs";
import * as path from "node:path";

const LINE = "Put your phone down tonight; tomorrow is already saving you a seat.";
const MAX_CHARS = 80;
const MIN_CHARS = 1;

function findFlaw(line: string): string | undefined {
  if (line.includes("\n") || line.includes("\r")) {
    return "the fortune has to stay on one line";
  }
  if (line.trim().length === 0) {
    return "the fortune cannot be blank space only";
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    return `the fortune must run ${MIN_CHARS} to ${MAX_CHARS} characters, this one runs ${line.length}`;
  }
  return undefined;
}

function run(): number {
  const flaw = findFlaw(LINE);
  if (flaw !== undefined) {
    console.error(`cannot write fortune: ${flaw}`);
    return 1;
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  const dest = path.join(outDir, "entry.txt");
  fs.writeFileSync(dest, LINE, "utf-8");

  // Check the file again after writing: the text the judge will
  // read has to be exactly the line that passed the checks above.
  const back = fs.readFileSync(dest, "utf-8");
  if (back !== LINE) {
    console.error(
      "cannot write fortune: entry.txt came back different from the checked line",
    );
    return 1;
  }

  console.log(`entry written: ${LINE}`);
  console.log(`length: ${LINE.length} characters`);
  return 0;
}

process.exit(run());
