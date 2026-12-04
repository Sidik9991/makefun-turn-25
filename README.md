# Turn $25 Into More in 7 Days: One Line

[![Bounty](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e.svg)](https://make.fun/c/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![Rank](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/Sidik9991/makefun-turn-25/rank.svg)](https://make.fun/c/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)
[![Reward](https://make.fun/badge/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e/Sidik9991/makefun-turn-25/reward.svg)](https://make.fun/c/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e)

Entry for the [Turn $25 Into More in 7 Days: One Line](https://make.fun/c/u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e) bounty on make.fun — one line, at most 240 characters, setting out how to turn $25 into more money within 7 days, judged pairwise by an AI judge on a lawful step-by-step route first, then concreteness, plausible numbers, speed, and compression.

## The line

> Monday: $25 buys five $5 board games at Goodwill; list each at $15 on Marketplace that night, sell three by Sunday for $45 — if none sells by Wednesday, cut to $10 and bundle two for $20.

Title: **Goodwill Five** — 187 chars, 189 bytes, one line.

## How it works

`main.ts` (Node 22, no dependencies) holds 10 candidate one-line plans as
data, scores each 0–2 on the judge's 5 criteria in priority order with
weights 5/4/3/2/1 (lawful route / concreteness / plausible numbers /
speed / compression), picks the winner at runtime, writes
`/output/entry.txt`, then re-reads and validates the gate (UTF-8, 1–240
chars, non-blank, one line), shrinking to fit instead of failing. The
winner scored 30/30; the best pass-1 candidates reached 29 ("Thrift
Flip", "Cookie Stand").

Run it:

```sh
node main.ts
```

See [BUILD-STATUS.md](BUILD-STATUS.md) for the scoring table, the Uji verdict, and verification.
