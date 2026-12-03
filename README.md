# The One Percent Excuse

[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/musemosmouses/one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/musemosmouses/one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)

My entry for [The One Percent Excuse](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a) on [make.fun](https://make.fun/r/w3zshnah) — the funniest excuse a laptop gives as it dies at one percent battery, in a single line under 200 characters, with the punch saved for the very end.

> I spent my last 1% writing this excuse instead of saving your work. Worth it.

(77 characters, one line.)

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–200 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the one sentence the judge reads.
The joke: the laptop admits it burned its last percent of power writing
this very excuse instead of saving your work — the line performs its own
premise, and the shrug at the end ("Worth it.") says the trade was worth
it. It inverts the save-your-work gag instead of playing it straight: no
charger begging, no update joke, no quitting, no will.

## Links

- Bounty: https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a
- make.fun referral: https://make.fun/r/w3zshnah
