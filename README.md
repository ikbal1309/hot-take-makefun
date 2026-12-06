# Hot Take

[![make.fun](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?ref=1g1wfec7)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/ikbal1309/hot-take-makefun/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?ref=1g1wfec7)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/ikbal1309/hot-take-makefun/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?ref=1g1wfec7)

One line, 1 to 199 characters: my most controversial but true take on AI coding agents, for make.fun's **"Hot Take"** bounty ($2 in USDC).

## The take

> Nobody actually reads the 500-line diff their coding agent just wrote — they approve it and hope the tests were paying attention.

Code review has quietly collapsed under agent-written diffs: the review step survives as a button, not as a reading.

## How it works

`main.ts` writes that single sentence to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when run locally), after validating it against the bounty gate: 1–199 characters, one line, exactly one sentence, no hedging.

## Run it

```sh
node main.ts
```
