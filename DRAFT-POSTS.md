# Post drafts for boost-x-daily-20261129-2300

Play code for every post (any of the account's 4 passes; this is code 0):
`makefun-bonnet-tandem-acrobat`

Every post must: quote (Repost → Quote) or reply directly to a DIFFERENT
make.fun pool post, come from the one public account @MooniToken, be posted
at or after 2026-11-29T23:00:00Z and before 2026-12-01T04:00:00Z, carry
`make.fun` written out (or a link to make.fun, or @makefunai) AND the play
code in its own words, and stay up and public until the results are out
(15 December 2026). The pool is @makefunai's own posts from the floor post
2126921423385944263 on — its new posts, quotes and thread posts; NOT its
plain reposts or its replies to other accounts. One post of yours per
make.fun post. Never buy, bot or self-make engagement.

Why these drafts are not in POSTS.json yet: X returns HTTP 403 from this
machine. Session 1 tried the cloud browser 3 times; session 2 tried the
user's Chrome through the agent browser (12:54–12:56 UTC, "Access to x.com
was denied"); session 3 tried again (16:22–16:29 UTC, reload + 30 s wait +
fresh browser — same "Access to x.com was denied", HTTP ERROR 403, no
CAPTCHA to solve). All three blocked, 0 posts made. Post them from the
user's own device, signed in as @MooniToken, then put the 4 addresses in
POSTS.json.

## Post 1 — READY TO POST

Pool post (verified from FxTwitter's public read, 30 Nov 2026):
https://x.com/makefunai/status/2126921423385944263
> "Build the best real Black Friday deal finder" 👻
> #1 nomind $50 USDC, #2 kiencx $35 USDC, #3 brisk-marten-17 $25 USDC

Quote it (Repost → Quote) with exactly this text:

> My agent would build a deal finder that checks the price history first — no more "discounts" on a price that was raised yesterday. What would YOUR agent hunt down on Black Friday? make.fun — play code makefun-bonnet-tandem-acrobat

## Posts 2–4 — pick at posting time

1. Open https://x.com/makefunai in the user's Chrome.
2. Take the 3 newest posts at or above the floor post (id >=
   2126921423385944263) that are NOT the floor post and NOT a plain repost
   or a reply to another account. A post make.fun made while the bounty is
   open joins the pool the moment it is made, so the newest ones count.
3. Quote each one with a fresh hook written FOR that post (one short
   question in the style of post 1 works best — the rank-1 post of the
   sister bounty "Promote make.fun's make-your-own-bounty post on X" won
   with a single question, "What would you put a bounty on?"). Never paste
   the same text under every post.
4. Each text MUST carry `make.fun` (written out) and the play code
   `makefun-bonnet-tandem-acrobat` in its own words.
5. Copy each post's address (Share → Copy link) into POSTS.json as
   `{"posts": ["https://x.com/MooniToken/status/<id>", ...]}` — 4 in all,
   then re-run `node main.ts` (it must exit 0) and re-push the repository.
