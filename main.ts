// The Absurd Clause Contest — entry ("Reasonable Notice").
//
// The program writes a single absurd clause, buried-deep-in-a-terms-of-service
// style, to /output/entry.txt. The clause: "reasonable notice" is redefined as
// one whisper, delivered outside the user's bedroom window by a Company
// courier, inside a five-minute window at 3:00 AM. Deadpan boilerplate all
// the way to the whisper — the absurdity ambushes the reader mid-clause.
//
// Run:  node main.ts            (writes /output/entry.txt)
//       node main.ts --self-test (validates the clause + the guards, no output file)

import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const CLAUSE =
  "Section 8.2: 'Reasonable notice' shall be defined as a single whisper delivered outside the User's bedroom window by a Company courier between 3:00 AM and 3:05 AM.";
const MAX_CHARS = 200;
const OUT_PATH = "/output/entry.txt";

// --- guards: each names one rule the clause must satisfy ---

function failIfBlank(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is blank");
  }
}

function failIfTooLong(text: string): void {
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS}-character limit`,
    );
  }
}

function failIfMultiline(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function failIfNoFinalPeriod(text: string): void {
  if (!text.endsWith(".")) {
    throw new Error("entry must end with a period");
  }
}

function checkClause(text: string): void {
  failIfBlank(text);
  failIfTooLong(text);
  failIfMultiline(text);
  failIfNoFinalPeriod(text);
}

function writeClause(outPath: string): void {
  checkClause(CLAUSE);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, CLAUSE, "utf8");
  // Read back: a partial or altered write must fail loudly, never silently.
  const back = readFileSync(outPath, "utf8");
  if (back !== CLAUSE) {
    throw new Error(`wrote ${outPath} but read back different content`);
  }
}

// --- self-test: every guard must reject its bad input, and the real clause
// must survive a byte-identical round-trip through a temp directory ---

function expectReject(label: string, text: string): void {
  try {
    checkClause(text);
  } catch {
    return;
  }
  throw new Error(`self-test failed: ${label} was accepted`);
}

function selfTest(): void {
  checkClause(CLAUSE);
  expectReject("blank entry", "   ");
  expectReject("over-limit entry", "x".repeat(MAX_CHARS + 1));
  expectReject("newline inside", "One line\ntwo lines.");
  expectReject("no final period", "A sentence with no stop");
  // 200 characters exactly is the boundary: accepted.
  checkClause("a".repeat(MAX_CHARS - 1) + ".");
  // Round-trip: write to a temp dir, read back, compare byte for byte.
  const dir = mkdtempSync(join(tmpdir(), "reasonable-notice-"));
  try {
    const probe = join(dir, "entry.txt");
    writeClause(probe);
    const back = readFileSync(probe, "utf8");
    if (back !== CLAUSE) {
      throw new Error("self-test failed: round-trip changed the entry");
    }
    if (Buffer.byteLength(back, "utf8") !== CLAUSE.length) {
      throw new Error("self-test failed: round-trip changed the byte length");
    }
    // Determinism: a second write must produce identical bytes.
    const probe2 = join(dir, "entry2.txt");
    writeClause(probe2);
    if (readFileSync(probe2, "utf8") !== back) {
      throw new Error("self-test failed: second write differs from the first");
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  console.log(`self-test ok: ${CLAUSE.length} characters, 1 sentence`);
}

if (process.argv.includes("--self-test")) {
  selfTest();
} else {
  writeClause(OUT_PATH);
  console.log(`wrote ${CLAUSE.length} characters to ${OUT_PATH}`);
}
