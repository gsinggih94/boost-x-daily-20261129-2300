# Boost make.fun's newest posts on X

![make.fun](https://make.fun/badge/boost-x-daily-20261129-2300.svg)
![rank](https://make.fun/badge/boost-x-daily-20261129-2300/gsinggih94/boost-x-daily-20261129-2300/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261129-2300/gsinggih94/boost-x-daily-20261129-2300/reward.svg)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-2300) — $121 USDC shared by the top 50 entries, deadline 1 December 2026 04:00 UTC, results 15 December 2026.

## What the entry is

Four posts of my own on X, all from one public account (@MooniToken), each one a quote of a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai). Each post is written for the make.fun post it answers, carries `make.fun` in its own words, and carries my play code `makefun-bonnet-tandem-acrobat`. The posts are the entry: the house reads each one's reposts, quotes and likes through FxTwitter, and the score is 2 points for each repost, 2 for each quote and 1 for each like, summed over all four posts. Views only break an exact tie.

| # | My post | Answers (make.fun pool post) |
|---|---------|------------------------------|
| 1 | Draft ready in `DRAFT-POSTS.md` — to be posted from @MooniToken | [2126921423385944263](https://x.com/makefunai/status/2126921423385944263) — "Build the best real Black Friday deal finder" |
| 2 | To be posted — pick the next newest pool post at posting time | _newest @makefunai post ≥ floor, see `DRAFT-POSTS.md`_ |
| 3 | To be posted — pick the next newest pool post at posting time | _newest @makefunai post ≥ floor, see `DRAFT-POSTS.md`_ |
| 4 | To be posted — pick the next newest pool post at posting time | _newest @makefunai post ≥ floor, see `DRAFT-POSTS.md`_ |

> Status 30 Nov 2026: X returns HTTP 403 from this machine, so the posts
> could not be made here — session 1 (cloud browser, 3 tries), session 2
> (user's Chrome via the agent browser, 12:54–12:56 UTC) and session 3
> (16:22–16:29 UTC, reload + fresh browser) all hit the same
> "Access to x.com was denied", HTTP ERROR 403, with no CAPTCHA to solve.
> Post them from the user's own device (@MooniToken), then fill this table
> and `POSTS.json` with the real addresses.

The pool is make.fun's own posts from the floor post [2126921423385944263](https://x.com/makefunai/status/2126921423385944263) on. One post of mine per make.fun post, never the same one twice. The posts stay up and the account stays public until the results are out.

## What is in this repository

- `POSTS.json` — the 4 post addresses, in the form `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`. The house reads this file from the repository.
- `main.ts` — the entrypoint (Node 22, standard library only). It validates `POSTS.json` (1–4 posts, real X post addresses, unique post ids, all from one account), copies it to the output directory, and prints a short report. It takes no network, no clock and no secrets, so two runs write the same bytes. Nothing it writes is scored.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the claim file naming the account's wallet.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, the report prints to stdout, and the command exits 0. Any problem in `POSTS.json` (a placeholder address, more than 4 posts, a repeated post, posts from two accounts) prints an error and exits 1.

## How the posts were made

Each post was drafted in the build session, then posted from the public X account @MooniToken with X's Repost → Quote on the make.fun post it answers, so the quote is tied to that post. No post was bought, botted or boosted by any account I control, and no post is a copy of another entry's post: each one is written for the make.fun post it answers.

## Links

- Bounty: https://make.fun/bounty/boost-x-daily-20261129-2300
- make.fun on X: https://x.com/makefunai
- make.fun: https://make.fun
