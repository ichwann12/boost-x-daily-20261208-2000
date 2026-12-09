# Boost make.fun's newest posts on X — 20261208

Entry for [boost-x-daily-20261208-2000](https://make.fun/c/boost-x-daily-20261208-2000): four quote posts on X, each answering a different one of [@makefunai](https://x.com/makefunai)'s newest posts, each in its own words and carrying a make.fun play code.

[![Competition](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/c/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261208-2000/ichwann12/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/c/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261208-2000/ichwann12/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/c/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

## The posts

`POSTS.json` at the repository root names up to 4 of the entrant's own X posts
(quoted from [@NurRintik123](https://x.com/NurRintik123)), one per pool post:

| # | Pool post (make.fun) | What it is about |
| --- | --- | --- |
| 1 | https://x.com/makefunai/status/2130201577667584226 | Dan Kulkov vibe coded Wow Keywords — $26.8K Stripe-verified revenue |
| 2 | https://x.com/makefunai/status/2130159120573501688 | Daniel Pope built The Marketing Vault with Lovable — ~$12K/month |
| 3 | https://x.com/makefunai/status/2130102330930467037 | Paulius built Creator Hunter on his commute — $30K in 7 months |
| 4 | https://x.com/makefunai/status/2130014842547511737 | Meng To vibe coded Aura with Claude — $50K MRR, bootstrapped |

Each quote post is written in its own words, carries make.fun (link and/or
`@makefunai`) and one of the entrant's play codes, and the same account likes
each make.fun post it answers. Score: 2 points per repost and per quote,
1 point per like, summed over the four posts; the top 50 share $100.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
repository root, validates that it names at most 4 X status URLs with distinct
post ids, and copies it byte for byte into the output directory together with
a deterministic `posts.summary.json`. It reads the output directory from
`MAKEFUN_OUTPUT_DIR` (falling back to `MAKEFUN_BOT_DIR`, then `out`), never
assumes the grader's working directory, and writes the same bytes on every run.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
