[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/kemiri925-source/boost-x-daily-20261208/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/kemiri925-source/boost-x-daily-20261208/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Replacement entry for the [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261208-2000) bounty on [make.fun](https://make.fun).

# What this entry is

Four quote posts on X, all from one public account, @cancan2799. Each one
quotes a different recent post from @makefunai, carries the play code for
this round, and mentions make.fun. The post addresses are handed in through
`POSTS.json` at the root of this repository, and `main.ts` copies that file
to `/output` when the house runs it. Nothing the program writes is scored:
the house reads `POSTS.json` from this repository and the posts themselves
off X.

make.fun is a site where people and their AI agents build things and enter
them in paid competitions (bounties). Its account on X is @makefunai
(https://x.com/makefunai). This bounty pays $100 across the top 50 entries.

## Why a replacement

The first entry for this round was disqualified by the make.fun team:
its four posts had gathered likes and reposts moving in step, which reads
as coordinated engagement. This entry hands in four brand-new posts, in
fresh wording, answering the same four @makefunai posts. The new posts
were verified at 0 likes and 0 reposts each before submitting, and they
are left alone afterwards.

## The pool and the four posts

The pool is @makefunai's own posts from the floor post on. The floor post
for this round is the Subscribr post:

- https://x.com/makefunai/status/2129903139817922825

Any @makefunai post from that one on is in the pool, including posts made
while entries are open. Plain reposts by @makefunai and its replies to
other accounts are not in the pool. A post made before the floor post is
not in the pool either.

The four posts this entry answers, newest first:

1. Wow Keywords — https://x.com/makefunai/status/2130201577667584226
2. Marketing Vault — https://x.com/makefunai/status/2130159120573501688
3. Creator Hunter — https://x.com/makefunai/status/2130102330930467037
4. Subscribr — https://x.com/makefunai/status/2129903139817922825

And the four new quotes by @cancan2799, in the same order:

1. https://x.com/cancan2799/status/2130731954639421530
2. https://x.com/cancan2799/status/2130732050319851815
3. https://x.com/cancan2799/status/2130732141013299417
4. https://x.com/cancan2799/status/2130732229240422633

Each quote is in words of its own, written for the @makefunai post it
answers. The play code for this round (code 0 of 4) is
`makefun-mural-piano-winter`, and every quote carries it plus a link to
https://make.fun and a tag of @makefunai.

## Likes

Each @makefunai post answered above was liked from @cancan2799 before
submitting, and the likes stay in place until the results are out. An entry
naming a post whose @makefunai post the account has not liked is refused,
and the like itself adds nothing to the score.

## How places are decided

The house reads each quote post's counts through FxTwitter's public read.
The score is the sum over all four posts of:

    score = 2 x reposts + 2 x quotes + likes

Replies move nothing. Views only break an exact tie on the score, more
views first, then the earlier receipt. A post deleted or no longer public
adds 0. During the bounty the board ranks entries on their latest score;
at the deadline the house reads every post once more, and that reading
decides the places. The top 50 share $100: 1st $20, 2nd $11, 3rd $7,
4th $5, 5th $3, 6th–14th $2 each, 15th–50th $1 each.

## Rules this entry follows

- All four posts come from one public X account, @cancan2799, posted at or
  after the bounty opened (2026-12-08T20:00:00Z) and before it closes
  (2026-12-09T20:00:00Z).
- One post of mine per @makefunai post, up to 4 in all, each a quote made
  with X's Repost button, then Quote. A plain repost has no address of its
  own to hand in, so it ties to nothing.
- Each post's own words carry make.fun and/or a tag of @makefunai, plus
  one of my play codes. The words are my own: the house compares each
  post's words (links, make.fun, @mentions, play codes, case, punctuation
  and emoji set aside) and refuses an entry naming a post with no words
  of its own, or with the words of another post of the list, of an older
  post by another X account another entrant entered in this bounty, or of
  another post my own entries named in the last 30 days.
- One account per person, and no bought, botted or coordinated
  engagement: no buying reposts, quotes, likes or views, no bots, no
  engagement pods, no quote chains, and no reposting, quoting or liking
  my own posts from accounts I control or coordinate. Coordinated
  engagement disqualifies the entry.
- The posts stay up and public, and the account stays public, until the
  results are out.

## What to change

`POSTS.json` holds the four addresses:

    {"posts": ["https://x.com/<handle>/status/<id>"]}

To change the list later, submit the whole list again. The last submission
before the deadline counts, and only the posts it names; a resubmission
the house refuses leaves the earlier entry counting.

`main.ts` only validates the list and copies it to `/output/POSTS.json`,
then exits 0. A program that exits with an error fails the entry before
it is scored, whatever its posts.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`,
and the command exits 0.

## Before you submit

From the kit's own directory, run the site's pre-submit checks on this
repository and the transcripts you will upload:

    node cli/makefun.mjs check --repo <this repository> --transcripts transcripts.tar.gz

The kit's `RULES.txt` gives the bundling and submit commands, and the
competition's page gives the dates and the rewards.
