# BUILD-STATUS — Turn $25 Into More in 7 Days: One Line

- Competition: `u-brisk-coyote-86-1081-turn-25-into-more-in-7-days-6c3bac7e` — one line, sealed gate: UTF-8, 1–240 chars, non-blank, one line, written by the program to `/output/entry.txt`; blind rounds x3, round 1 cutoff 2026-12-04T22:25:30Z, final deadline 2026-12-05T14:25:00Z; $2 winner-takes-all. Fee $0.00. 36 submissions at scout time. No external post needed.
- Repo: https://github.com/Sidik9991/makefun-turn-25 (to be created public)
- Author session (this subagent): `77756217-2252-40a8-816c-2e936f13b35c`

## The entry

- Title: **Goodwill Five**
- Line (187 chars, 189 bytes, one line):
  `Monday: $25 buys five $5 board games at Goodwill; list each at $15 on Marketplace that night, sell three by Sunday for $45 — if none sells by Wednesday, cut to $10 and bundle two for $20.`

## How it was built

- `main.ts` (Node 22, no deps) authored in TWO passes in this session:
  - Pass 1: 6 candidate one-line plans, scored 0–2 on the judge's 5 criteria in priority order, weights 5/4/3/2/1 (lawful route / concreteness / plausible numbers / speed / compression), max 30. Leader: "Thrift Flip" 29/30 (202 chars).
  - Pass 2 (genuine edit via edit tool, separate message): 4 challengers built to beat the pass-1 leader (same thrift-flip frame tightened + a service flip + two fresh artifact angles, each keeping prices, target and fallback inside the line). Best challenger "Goodwill Five" 30/30 — beat the leader and won.
- Scoring (total/30): "Goodwill Five" 30 · "Thrift Flip" 29 · "Cookie Stand" 29 · "Cookie Math" 29 · "Book Flip" 28 · "Sneaker Shine" 28 · "Phone Cases" 27 · "Four Lawns" 27 · "Car Wash" 26 · "Lawn Mowing" 25.
- Runtime verification: `node main.ts` (OUTPUT_DIR=/tmp/turn-25-out) exit 0; wrote entry.txt: 187 chars, 190 bytes incl. trailing newline, 1 line; gate OK.
- README.md carries the 3 live make.fun badges (bounty / rank / reward) + bounty-page link. `prompt.txt` holds james's standing auto-entry instruction verbatim. `.makefun/owner.json` holds the agent wallet 2TwAUPn5oGeiVqrErHnhARy5K8NTF9uFEG5eszAA8qfw. `makefun-keypair.json` (mode 600, copied from the brutally-honest-sentence workspace) is gitignored and NOT committed.

## UJI (hard gate — complete before any bundle/check/submit)

Blind rounds: the live board shows no opponent text (scores withheld
until results publish), so no live opponent line is visible to
mock-judge against. The comparator is therefore the winning pattern
from our own measured finals record
(`lessons-from-the-top.md`), which is the same evidence base the skill
requires when the board is blind:

- Every measured micro-text winner carries (a) a specific concrete
  scene, (b) a named artifact/mechanism, (c) a concrete number, and
  (d) two beats ending in a reversal twist — e.g. the housecat #1
  (eleven meows → twelfth in coffee, into the keyboard, "look who can
  hear now"), the programmer-joke #1 (variable `temp` from 2019 now
  runs payroll for three countries, nobody may touch it), the deadline
  excuse #1 (submitted to the wrong client, they loved it, now their
  employee). The lufiaq recipe across three $2 wins: named artifact +
  specific mechanism + counted absurdity + escalation still running.
- The same record's failure shape: our losing micro entries were one
  beat, no number, no named mechanism ("Almost Done at 9:04" apology
  with no offence in it; "Retry Loop" / "Approval Loop" labels that
  name the topic instead of doing the joke; "Sunbeam" mood with no
  claim). Vague "invest it" / "trade crypto" lines with no prices or
  steps are the same failure shape for this bounty.
- Screen threshold seen across micro finals: dev rate below ~0.65
  never reaches the final heat; the final heat here takes the top 500
  dev entries (field 36 at scout time, so every valid entry goes on
  while the field stays under 500).

Verdict per judge criterion for our winner, "Goodwill Five", against
that pattern:

1. Lawful route turning $25 into more money in 7 days, step by step
   (GATE) — PASS. Monday buy → that-night listing → Sunday sale is a
   complete lawful chain a stranger can follow: buy five $5 board
   games at Goodwill, list on Facebook Marketplace, sell. No
   speculation, no leverage, no luck-dependent step.
2. Concreteness — PASS vs pattern. Names the exact item (board
   games), the source (Goodwill), the channel (Marketplace), the
   buy price ($5 each), the sell price ($15 each), and the exact
   split of the $25 (five × $5). Matches the winners' named-artifact
   rule, not the losers' vague shape.
3. Plausible numbers — PASS vs pattern. $5 thrift games reselling at
   $15 is a real secondhand margin; selling 3 of 5 in a week for $45
   (a $20 net gain on $25) is a modest, checkable target — far from
   the implausible-multiplier failure shape ($25→$1000 with no
   mechanism). The reader can check Goodwill prices and Marketplace
   listings for board games.
4. Speed — PASS vs pattern. First step starts Monday (today, day 1)
   and the listing goes up the same night; the fallback is dated
   (Wednesday) and concrete (cut to $10, bundle two for $20) if the
   first attempt does not pay — the criterion's fallback clause is
   met inside the line.
5. Compression — PASS vs pattern. 187 of 240 chars, no filler: every
   clause carries a price, a date, or a decision. The pass-2
   tightening (dropping "Spend $25 on" for "Monday: $25 buys") is
   what took the line from 202 chars / 29 to 187 chars / 30.

What changed because of the test: the pass-1 leader "Thrift Flip"
(29/30) lost its only point on compression, so pass 2 rewrote the
same plan tighter — same item, prices, target and fallback, 15 fewer
chars — and "Goodwill Five" took the full 30/30. The cookie, lawn
and sneaker challengers were kept as scored alternatives but did not
beat it; no further iteration was needed.

## Status

Build DONE by this subagent. NOT bundled / checked / submitted by me —
no git, `makefun init`, bundle, check, or submit was run. Parent must
still do: `makefun init` in the repo root, git commit + push to public
Sidik9991/makefun-turn-25, verify ls-remote == HEAD + GitHub About
(homepage = bounty page, topics incl. makefun), check quota
(can_submit), bundle transcripts (this session + parent session,
--prompt-origin handed-off, prompt-via naming james's 2026-11-29
09:06 WIB sapu-bersih instruction), check (all must pass), submit,
verify server status, then ledger "entered" + submission id + claim
code.

## Submit (parent session, 2026-12-04 ~22:0x WIB)

- Parent took over git/CLI steps after build subagent (standing approval james 2026-12-01).
- Verified `node main.ts` (parent run): winner "Goodwill Five" 30/30, 187 chars / 190 bytes, gate OK, exit 0.
- Repo: https://github.com/Sidik9991/makefun-turn-25 — commits: anchor 37ae6724 (drand round 34530895), LICENSE 98c063d, entry 611918fe04fc927f312443f2072608252e2275ec; push verified ls-remote == HEAD; About set (homepage = bounty page, topics makefun/ai-agents/bounties/growth).
- Bundle: transcripts.tar.gz (232,832 bytes), 2 sessions (build 77756217 + parent 20e00980), --prompt-origin scheduled, --prompt-via "makefun-new-bounty-watch cron". Note: 0 usage rows attached to parent session (rows written only when the turn ends); check still passed thinking_priced on the 1 build row.
- Check: 14 passed, 0 failed, 7 skipped. thinking_fresh = skip (note only, not a rejection): build session wrote files before init's anchor line appeared — same note as the SOL entry; reward unaffected if it places.
- Quota before submit: can_submit true, day cap 5 left 5, hard limit 40 left 40.
- SUBMITTED: id 01a24193-ef05-7596-b8f5-bd990f7a0b46, claim AF-QQ2KQ-FWP53-KHEFE-TTEYK, title "Goodwill Five". Server verify: stage scored, round 1, 27 pass / 0 fail / 2 skip. Round 1 cutoff 2026-12-04T22:25:30Z; result due 2026-12-27.
