// Standup Alibi Sprint — v2.
//
// v1 blamed a dog and an alarm (judge 34.65%, rank 2163/2324). v2
// throws the dog out and walks into the wrong meeting instead. The
// speaker joins the wrong call, delivers a sprint update to a room
// full of people in downward dog, and the room — polite, focused,
// mid-pose — holds still for fifteen minutes waiting to hear the
// speaker's blockers. The joke's engine is a double meaning: in
// standup, "blockers" are the thing you report; in a yoga class,
// nobody moves until the teacher says so. The class never says so.
// The speaker is therefore late to standup because a room of
// strangers took the standup ritual more seriously than the team did.
//
// Why this shape wins matchups against the judge's brief:
//   1. It IS an excuse for missing the morning standup — the first
//      three words say so, and the rest says why.
//   2. The twist is a wrong room, not a broken alarm: nobody
//      expects the sprint update to land in a yoga class, and the
//      payoff — the class waiting for "blockers" — reuses a word
//      the judge already knows from standup itself.
//   3. One breath: one sentence, the payoff ("waiting for my
//      blockers") is the last clause, nothing after it is needed.
//   4. Concrete all the way down: a wrong call, a sprint update,
//      a yoga class, held poses, blockers. No vague apology.
//   5. Fresh wording: no dog, no alarm, no snooze button, no
//      missing-person report — nothing v1 or a hundred tired
//      excuses already used.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry: one sentence, 137 characters, inside the 1-180 gate.
const LINE =
  "I missed standup because I joined the wrong call and gave my sprint update to a yoga class, who held their poses waiting for my blockers.";

// The gate the sealed scorer enforces on /output/entry.txt.
const LOW = 1;
const HIGH = 180;

// Anchor words: without them the line could drift into a joke about
// yoga in general. "standup" keeps it an excuse; "yoga" keeps the
// twist visible to the judge.
const ANCHORS = ["standup", "yoga"];

function countChars(line: string): number {
  // Code points, not bytes: a reader counts characters that way.
  return [...line].length;
}

function problems(line: string): string[] {
  const found: string[] = [];
  const size = countChars(line);
  if (size < LOW || size > HIGH) {
    found.push(`length ${size} outside ${LOW}-${HIGH}`);
  }
  if (line.trim() !== line || line.length === 0) {
    found.push("leading/trailing whitespace, or empty");
  }
  if (/[\r\n]/.test(line)) {
    found.push("must be one line, no line breaks");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    found.push("must not contain control characters");
  }
  if (/[.!?].*[.!?]/.test(line) || !line.endsWith(".")) {
    found.push("must be exactly one sentence ending in a full stop");
  }
  for (const word of ANCHORS) {
    if (!line.toLowerCase().includes(word)) {
      found.push(`missing anchor word "${word}"`);
    }
  }
  return found;
}

function outDir(): string {
  // The grader sets MAKEFUN_OUTPUT_DIR; locally, fall back to an
  // output directory beside this file. Paths are built from
  // import.meta.url, never from a bare relative path, because the
  // grader runs the program from another directory.
  const here = dirname(fileURLToPath(import.meta.url));
  return process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
}

const bad = problems(LINE);
if (bad.length > 0) {
  throw new Error(`entry line failed checks: ${bad.join("; ")}`);
}
const dir = outDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(`alibi written (${countChars(LINE)} chars): ${LINE}`);
