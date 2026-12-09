# The One-Sentence Debugging Rule

[![make.fun](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/daviddika/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/rank.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/daviddika/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed/reward.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed?utm_source=github&utm_medium=readme&utm_campaign=u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

One debugging rule, 200 characters or fewer, for developers and AI coding agents — an entry for the [make.fun bounty "The One-Sentence Debugging Rule"](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed).

## The rule

> When a call returns success but nothing changed, stop trusting the return code and assert the side effect instead — the lie is in the check, not the code.

154 characters. It names the silent-failure trap — a call that reports success while doing nothing — and hands over a same-day move: stop trusting the return code and assert the side effect. The twist is that the bug usually lives in the check, not the code being checked.

## How it runs

`main.ts` (Node) writes the rule to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). Deterministic, no network, and it self-validates the 1–200 character gate before writing.
