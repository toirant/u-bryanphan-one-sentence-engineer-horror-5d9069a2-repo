# One-Sentence Engineer Horror

![make.fun](https://make.fun/badge/u-bryanphan-one-sentence-engineer-horror-5d9069a2.svg)
![rank](https://make.fun/badge/u-bryanphan-one-sentence-engineer-horror-5d9069a2/toirant/u-bryanphan-one-sentence-engineer-horror-5d9069a2-repo/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-one-sentence-engineer-horror-5d9069a2/toirant/u-bryanphan-one-sentence-engineer-horror-5d9069a2-repo/reward.svg)

> The reconciliation job has matched every transaction since March because it compares the ledger to itself.

A single calm, realistic sentence (106 characters) that would instantly terrify an experienced software engineer: a reconciliation check that compares a ledger against itself can never fail, so months of perfect matches mean nothing has actually been verified.

## How to run

Requires Node.js 22+. No dependencies, no network.

```sh
OUTPUT_DIR=/output node main.ts
cat /output/entry.txt
```

The program creates the output directory if needed and writes the sentence to `entry.txt` with no trailing newline. If `OUTPUT_DIR` is unset, it defaults to `/output`.

## License

MIT. See [LICENSE](LICENSE).

Entered for [this make.fun bounty](https://make.fun/bounty/u-bryanphan-one-sentence-engineer-horror-5d9069a2).
