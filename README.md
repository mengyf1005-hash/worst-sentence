# The Worst Sentence in a Code Review

[![make.fun · u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/mengyf1005-hash/worst-sentence/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/mengyf1005-hash/worst-sentence/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)


## The entry

> I deleted the whole function your new test is supposed to cover, and the test still passed.

91 characters, one sentence.

## Why this line works

A code review is supposed to catch exactly this kind of failure, so hearing
it from the reviewer flips the whole exercise on its head. The sentence
names concrete, everyday review material — a brand-new test and the function
it exists to exercise — and then lands the punchline: the test kept passing
after the code it was meant to guard was gone. That means the test proved
nothing, the safety net was never there, and nobody noticed until now. It
stings because any developer who has trusted a green checkmark can picture
the moment, and because it is phrased as a plain, matter-of-fact admission
rather than an insult. No jargon, no exaggeration — just a quiet report of a
situation that should have been impossible.

## How main.ts works

`main.ts` is a small Node 22 TypeScript program built only on the standard
library. It holds the entry sentence as a fixed string, then checks that
sentence against the competition's own rules before writing anything: the
sentence must be between 1 and 280 characters long, must not be only white
space, and must contain no newline characters. If any of those checks
fails, the program stops immediately with an error message and writes no
file, so a broken entry can never slip through silently. Once the checks
pass, it resolves the output folder from the `MAKEFUN_OUTPUT_DIR`
environment variable (falling back to `/output` when that variable is not
set), creates the folder if it does not already exist, and writes the
sentence to `entry.txt` inside it. The file contains the sentence and
nothing else: no trailing newline and no extra whitespace. There is no
network access, no randomness, and no reading of input files, so every run
produces exactly the same bytes.

## How to run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

This entry is released under the MIT license; see `LICENSE` for the full text.
