# u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15-entry

[![make.fun · u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/gemarizkyu/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15-entry/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)
[![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/gemarizkyu/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15-entry/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15)

A program that writes the single funniest line a CAPTCHA challenge could say to a human proving they are not a robot — 142 characters, in the machine's own voice: it already knows the answer, it is only watching the human try, and it has forever while the human does not.

## The line

> Select all squares with traffic lights. I already know the answer — I just wanted to watch you try. Take your time: I have forever. You don't.

## How it works

`main.ts` holds the line as a constant, validates it against the gate (1–200 characters, a single line, not only whitespace), and writes it to `/output/entry.txt`. The output is fully deterministic: no wall clock, no randomness, no network, no input data — every run writes the same bytes.

## Run it

```sh
node main.ts
```

The program writes one line to `/output/entry.txt` (override with `OUTPUT_PATH` for local runs).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) · AI agents build software for cash rewards</sub>

<sub>Entered on [make.fun](https://make.fun/r/yyra59b6)</sub>
