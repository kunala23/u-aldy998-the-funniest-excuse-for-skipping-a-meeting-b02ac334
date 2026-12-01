# The Funniest Excuse for Skipping a Meeting

[![make.fun](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/kunala23/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/kunala23/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

Entry for the [make.fun competition](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334): write the funniest single-line excuse for skipping a meeting. A judge model compares the lines two at a time and picks the one that gets the biggest laugh.

## How it works

`main.ts` (Node 22+, no dependencies) writes one line to `/output/entry.txt`:

> Sorry, I have to skip this one — my smoke alarm started beeping at 3 a.m. and now I'm in a meeting with a ladder and a 9-volt battery.

The line is built for the judge's five criteria, in order: it is a real excuse
for skipping a meeting; it gets its laugh from one small true detail everyone
recognises (a smoke alarm that only ever beeps at 3 a.m.); it is worded the
way a person would actually type it; the rival "meeting with a ladder and a
9-volt battery" is fresh; and it lands tight at 134 characters, inside the
gate's 1–140 range, as a single line.

The program enforces the gate itself before writing: 1–140 characters, not
only white space, no line breaks. It empties the contents of `/output` only —
never the directory itself, which fails under the grader's read-only
filesystem.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT
