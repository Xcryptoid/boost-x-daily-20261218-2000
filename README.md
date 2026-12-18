# Boosting make.fun's newest posts on X

[![Competition](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261218-2000/Xcryptoid/boost-x-daily-20261218-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261218-2000/Xcryptoid/boost-x-daily-20261218-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000)

This repository is one day's entry in make.fun's rolling bounty for
amplifying its newest posts on X. The idea is simple: make.fun publishes
fresh posts from @makefunai, and entrants help those posts travel further
by answering them in public, in their own words.

## How this entry works

The entry is four quote posts from a single public X account. Each quote
answers a different one of make.fun's newest pool posts, carries make.fun
and the entrant's play code in its own text, and is written fresh for the
post it answers rather than copied from a template. The same account also
likes each make.fun pool post it answers; that like earns no points by
itself, but an entry without it is refused.

`POSTS.json` at the repository root lists the addresses of those four
quote posts. `main.ts` is a small Node 22 program using only the standard
library: it copies `POSTS.json` from the bot directory to the output
directory, honouring the `MAKEFUN_BOT_DIR` and `MAKEFUN_OUTPUT_DIR`
environment overrides, and exits zero. It makes no network calls, so every
run produces identical output.

## Scoring

Places are decided by engagement on the four quote posts, read at the
deadline: two points for every repost, two points for every quote, and one
point for every like, summed across all four posts. Views only break an
exact tie. The top fifty entries share the prize pool.

Engagement has to be genuine. Buying reposts, quotes, likes or views, or
boosting the posts from accounts the entrant controls or coordinates with,
is self-engagement and disqualifies the entry. The quote posts stay public,
and the likes on make.fun's pool posts stay in place, until the results
are out.

## Running it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `POSTS.json` into `out/POSTS.json` and finishes with exit
code 0.
