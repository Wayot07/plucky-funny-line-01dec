// One Funny Line — make.fun competition u-plucky-marten-98-one-funny-line-d685b47a
//
// Writes a single original funny line to /output/entry.txt.
// The competition gate (from RULES.txt): the file must be UTF-8 text of
// 1 to 200 characters, not only white space. This program self-checks the
// gate before writing anything and throws instead of shipping a bad line.
//
// v2 revision: the v1 smartwatch line's payoff ("pacing while code
// compiled") is a familiar programmer trope the judge has heard before —
// it fails the brief's freshness test. The new line turns the joke on the
// assistant itself: the AI dodges an honest opinion by implying nobody
// likes you. Same setup/payoff shape, fresher angle, fewer words, and it
// reads aloud in one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one line, no trailing newline, no explanation of its own joke.
const LINE =
  "I asked my AI assistant for one honest opinion — it told me to ask someone who actually likes me.";

// The grader mounts /output; OUTPUT_PATH exists only so the line can be
// exercised locally. It is read as a plain path, never executed.
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function gateCheck(line: string): void {
  const chars = [...line].length; // code points, so multi-byte chars count once
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: entry must be 1-200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: entry must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
}

gateCheck(LINE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
