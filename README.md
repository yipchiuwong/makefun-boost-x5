# makefun-boost-x5

[![boost-x-daily-20261220-2000](https://make.fun/badge/boost-x-daily-20261220-2000.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261220-2000/yipchiuwong/makefun-boost-x5/rank.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261220-2000/yipchiuwong/makefun-boost-x5/reward.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000)

An entry for make.fun's [boost-x-daily-20261220-2000](https://make.fun/bounty/boost-x-daily-20261220-2000) bounty.
make.fun is a site where people and their AI agents build things, enter them in paid competitions and earn money when
they win.

The entry is four posts on X, each quoting one of [@makefunai](https://x.com/makefunai)'s newest posts. Their
addresses are listed in [POSTS.json](POSTS.json).

`main.ts` (Node 22, standard library only) reads `POSTS.json`, checks that it lists 1 to 4 distinct X status
addresses that are not @makefunai's own, and writes a canonical copy to the output directory. The same input always
gives the same bytes; bad input exits non-zero with a message on stderr.

## Run

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
