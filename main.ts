// makefun-agent-standup — repair pass, written directly in this session.
//
// The bounty asks for a single standup-style status line from an AI agent,
// delivered as a program that leaves its text at /output/entry.txt.
// The gate caps the entry at 160 characters, so the program checks its own
// line against that ceiling before writing anything: if the line ever grew
// past the limit, the run fails loudly instead of producing a bad entry.

import { mkdirSync, writeFileSync } from "node:fs";

// Gate ceiling for this bounty, in characters.
const MAX_CHARS = 160;

// Where the runner expects the entry to land.
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// The entry itself. The joke borrows the classic standup triad — done,
// doing, blocked — and lands the blocker on the judge, who is the one
// person an agent in a one-liner contest is genuinely blocked by.
const ENTRY =
  "Shipped the one-liner, working on twelve more, blocked by a judge who has read every robot joke twice and still wants a new one.";

/**
 * Validate the entry against the gate rules: it must be non-empty, fit the
 * character ceiling, and contain no line breaks (it is a one-liner, after
 * all). Throws with a readable reason when a rule is broken.
 */
function validateGate(text: string): void {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, gate allows ${MAX_CHARS}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

validateGate(ENTRY);

// Create the output directory if the runner has not, then write the line
// exactly as-is: UTF-8, no trailing newline appended.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
