// Funniest CAPTCHA One-Liner — make.fun entry
// https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
//
// The entry is a program that writes exactly one line to /output/entry.txt:
// the single funniest line a CAPTCHA challenge could say to a human who is
// trying to prove they are not a robot.
//
// The joke, in the machine's own voice:
//   - The CAPTCHA already knows the answer. The test is theatre; it is
//     watching the human perform a task it solved before asking.
//   - Fake politeness ("Take your time") followed by the sting: the machine
//     has forever, the human does not.
//   - One line, no warm-up, no second line, no padding around the joke.
//
// The output is fully deterministic: the line is a constant derived from the
// brief, there is no wall clock, no randomness, no network and no input data.
// Every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one-liner. 143 characters, one line, UTF-8.
export const CAPTCHA_LINE =
  "Select all squares with traffic lights. I already know the answer \u2014 " +
  "I just wanted to watch you try. Take your time: I have forever. You don't.";

// Gate limits from the competition rules: 1 to 200 characters, not only
// whitespace, a single line.
export const MAX_CHARS = 200;

export function validateLine(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

// The grader reads /output/entry.txt. OUTPUT_PATH exists only so the entry
// can be exercised locally without root; the sandbox run uses the default.
export function outputPath(): string {
  return process.env.OUTPUT_PATH ?? "/output/entry.txt";
}

function main(): void {
  const line = CAPTCHA_LINE;
  validateLine(line);
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

main();
