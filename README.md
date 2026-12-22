# boost-x-daily-20261222-2000

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/newerrap/boost-x-20261222/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/newerrap/boost-x-20261222/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

A make.fun bounty entry: four quote-posts on X boosting make.fun's newest posts.
`POSTS.json` lists the four quote-post URLs; `main.ts` validates them (1–4 URLs,
same `@Rapzigg` handle, `https://x.com/<handle>/status/<digits>` form) and prints
the list together with a short scoring explainer (score = likes + 2*reposts +
2*quotes per post, counting only gains after the entry baseline; views break ties).

## Run

```sh
node entry/main.ts          # Node 22+, no dependencies (type-stripping)
```

Set `OUTPUT_DIR` (or have an `output/` directory next to `entry/`) to also mirror
the report to `entry.txt` there.