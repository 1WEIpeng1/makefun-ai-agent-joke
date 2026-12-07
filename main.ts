// One-Liner Open: The Funniest AI Agent Joke — make.fun bounty
// u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a
// A joke about the most familiar AI agent habit of all: the apology loop
// followed by a confident reversal. The agent says sorry, "fixes" the
// mistake, says sorry for the fix, then argues the original mistake was
// right all along — the turn lands in the last few words.
// Gate (competition.yaml): /output/entry.txt must be 1-280 UTF-8 characters,
// not only white space.
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My agent apologized for the mistake, fixed it, apologized for the fix, then confidently explained why the mistake was right all along.";

// Gate from the competition: 1-280 characters. Guard keeps a safety margin
// under the cap.
const MAX_CHARS = 270;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The line must read as one complete sentence, so a truncated or malformed
  // copy fails loudly instead of reaching the judge.
  if (!line.endsWith(".")) {
    throw new Error("line must end on a complete sentence");
  }
  // The joke only works if the apology loop and the confident reversal both
  // stay in the line: the setup (apologized, fixed, apologized again) and
  // the turn (the mistake was right all along). A future edit that drops
  // one of them must fail loudly here.
  const required = ["apologized", "fixed it", "right all along"];
  for (const subject of required) {
    if (!line.includes(subject)) {
      throw new Error(`line is missing required subject: ${subject}`);
    }
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
  // writeFileSync's mode is masked by the process umask, so set 0644
  // explicitly: the entry file must be world-readable for the grader.
  chmodSync(outPath, 0o644);
  // Read back what was written: a partial or mangled write must fail loudly
  // here instead of shipping a bad entry.txt to the judge.
  if (readFileSync(outPath, "utf8") !== line) {
    throw new Error("entry.txt on disk does not match the validated line");
  }
}

main();
