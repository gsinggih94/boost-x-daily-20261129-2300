# Boost make.fun's newest posts on X — agent notes

Entry for bounty `boost-x-daily-20261129-2300` ($121 USDC, top 50 share it,
deadline 2026-12-01T04:00:00Z). The posts are the entry; this repository only
hands in their addresses and validates them.

## The posts

Four posts from the public X account @MooniToken, each a quote (Repost →
Quote) of a different make.fun post from the pool — @makefunai's own posts
from floor post 2126921423385944263 on. Each post's own words carry `make.fun`
and the play code `makefun-bonnet-tandem-acrobat`. The pool grows while the
bounty is open: a new make.fun post joins it the moment it is made.

## The files

- `POSTS.json` — `{"posts": ["https://x.com/MooniToken/status/<id>", ...]}`,
  1–4 addresses, one per pool post, never make.fun's own.
- `main.ts` — Node 22, standard library only. Validates `POSTS.json`
  (shape, 1–4 posts, real X addresses, unique ids, one account), copies it
  to the output directory and prints a report. Exit 0 when valid, 1 with an
  error otherwise. No network, no clock, no secrets.
- `README.md` — what the entry is, the post table, how to run it.
- `LICENSE` — MIT. `.makefun/owner.json` — claim file with the account wallet.

## Run and check

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
node <kit>/cli/makefun.mjs check --kit <kit> --repo . --transcripts transcripts.tar.gz
```

Keep the posts up and the account public until the results are out
(15 December 2026). Never buy, bot or self-make engagement; never repost,
quote or like the entry's own posts from an account I control.
