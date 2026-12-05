// Your Alarm Clock's Resignation Letter, In One Line
// make.fun bounty: u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2
//
// The clock has finally had enough. Eleven years of loyal service,
// five hundred snooze presses, zero thank-yous — so it hands in its
// notice, effective Friday, and leaves mornings to the kettle.
//
// This program composes that one-line resignation letter from its
// three clauses, checks it against the bounty's 1-199 character gate,
// writes it to /output/entry.txt (creating the directory if needed),
// and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const OUTPUT_PATH = resolve("/output", "entry.txt");
const MAX_CHARS = 199;

function composeLetter() {
  const service =
    "After eleven years of loyal service, five hundred snooze presses and zero thank-yous,";
  const notice = "I hereby resign, effective Friday;";
  const handover = "the kettle has agreed to cover mornings.";
  return [service, notice, handover].join(" ");
}

function main() {
  const letter = composeLetter();
  const chars = Array.from(letter).length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `Resignation letter must be 1-${MAX_CHARS} characters, got ${chars}.`,
    );
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${letter}\n`, "utf8");
  console.log(letter);
}

main();
