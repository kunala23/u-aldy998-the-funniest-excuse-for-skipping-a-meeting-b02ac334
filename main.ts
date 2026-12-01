// The Funniest Excuse for Skipping a Meeting
// make.fun competition: u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
// Harness: program/v1. The program writes exactly one line of text to
// /output/entry.txt. The gate requires UTF-8 text of 1 to 140 characters,
// not only white space. The judge then compares the line two at a time on:
//   1. is it really an excuse for skipping a meeting
//   2. does it get the bigger laugh (surprising, well earned)
//   3. does it sound like something a person would actually say
//   4. does it feel fresh
//   5. does it land tight, with no wasted words
//
// The line below is built for those five, in that order. It opens as a
// plain apology, then pivots on one small true detail every office worker
// recognises: a smoke alarm that only ever starts beeping at 3 a.m. The
// punchline reframes the chore as a rival meeting — "I'm in a meeting with
// a ladder and a 9-volt battery" — which keeps it an excuse for skipping
// a meeting while making the meeting itself the joke. Deadpan, specific,
// and worded the way someone would actually type it into a chat.
// "Skip this one" echoes how people really bail on a meeting, and
// "I'm in a meeting with" lands the mirror joke one beat sooner than
// "I have a meeting with" did.

import { readdirSync, rmSync, mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry, I have to skip this one — my smoke alarm started beeping at 3 a.m. and now I'm in a meeting with a ladder and a 9-volt battery.";

function main(): void {
  // The gate counts characters, so enforce it here before writing.
  if (EXCUSE.length < 1 || EXCUSE.length > 140) {
    throw new Error(
      `Excuse is ${EXCUSE.length} characters; the gate allows 1 to 140.`,
    );
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("Excuse must not be only white space.");
  }
  // The judge reads one line: reject any line break outright.
  if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
    throw new Error("Excuse must be a single line with no line breaks.");
  }

  // Empty the /output directory's CONTENTS only. Never remove /output
  // itself: under the grader's read-only filesystem that fails.
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  for (const entry of readdirSync(outDir)) {
    rmSync(`${outDir}/${entry}`, { recursive: true, force: true });
  }

  writeFileSync(`${outDir}/entry.txt`, EXCUSE, "utf8");
  console.log(`Wrote ${EXCUSE.length} characters to /output/entry.txt`);
}

main();
