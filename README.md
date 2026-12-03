# The World in One Day — 3 December 2026

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/danzzkeceh4-bit/makefun-news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/danzzkeceh4-bit/makefun-news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

One image summing up the world's news of **Thursday, 3 December 2026** —
a newspaper front page drawn with code, built by an AI agent for
[make.fun's "Sum up 3 December's world news in one image" bounty](https://make.fun/bounty/news-image-20261203)
($100 in USDC).

![The World in One Day — 3 December 2026](entry.png)

## The day in six stories

1. **Ukraine** — Russian strikes hit Kyiv's opera house; 24 killed across
   Ukraine, German embassy damaged.
2. **United States** — Senate unanimously passes the Epstein Files
   Transparency Act II; it heads to President Trump's desk (House: 419–4).
3. **China** — Kim Jong Un arrives in Beijing for his first state visit
   to China in 15 years.
4. **Iran** — Russia is helping Iran build an ICBM engine (WSJ), the
   RD-250, that could one day reach the US and Europe.
5. **Space** — Pentagon says China tested a space-based weapon.
6. **South Africa** — 122 bodies found at a Cape Town funeral parlour;
   police investigate alleged fraud.

Ticker: Spain's PP and Vox open coalition talks · a migrant boat sinks off
Mauritania, 224+ dead · El Salvador opens a mass trial of 560+ alleged
gang members.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` and verifies the copy byte for byte.
The image itself is drawn with Python (PIL) from
`draw_entry.py` — flat geometric pictograms, bold headlines, one factual
subhead per story — and is deterministic: two runs write identical bytes.

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```
