# Boost make.fun's newest posts on X

[![Boost make.fun's newest posts on X](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![Rank](https://make.fun/badge/boost-x-daily-20261203-0800/Dansam97/boost-x-daily-20261203-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![Reward](https://make.fun/badge/boost-x-daily-20261203-0800/Dansam97/boost-x-daily-20261203-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261203-0800) — $100 pool, 50 places, 1st $20. Entries open Thu 2026-12-03 15:00 WIB and close Fri 2026-12-04 15:00 WIB.

## The entry

Four posts on X from one public account (@Sambeta19), each a quote of — or a direct reply to — a different @makefunai pool post (pool = @makefunai posts with numeric id at or above the floor post 2127714998575321542), each carrying make.fun and/or @makefunai plus one play code, and each pool post liked by the same account before submitting. The posts stay up and public until the results are out.

Score = sum over the four posts of (2 × reposts + 2 × quotes + 1 × likes); views break exact ties only.

## How this repo works

- `main.ts` (Node 22, standard library only, no network) copies `POSTS.json` from the repo root to the output directory (`MAKEFUN_OUTPUT_DIR`, default `/output`). It runs twice with exit code 0 and writes byte-identical output both times.
- `POSTS.json` holds the addresses of the four X posts. It is a placeholder (`{"posts": []}`) until the posts are made; the real URLs are filled in before submission.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Draft posts

Each draft is written for a different @makefunai pool post, in its own words, and carries make.fun and/or @makefunai plus exactly one play code from this edition. Dani posts them from his own phone as @Sambeta19.

1. (190 chars) — play code `makefun-foghorn-hyacinth-avocado`

   > Baru nyobain bangun game bareng AI di make.fun — dari ide kosong jadi playable dalam hitungan menit. Ini beneran masa depan bikin game. Coba sendiri, gratis! makefun-foghorn-hyacinth-avocado

2. (149 chars) — play code `makefun-violet-falcon-wind`

   > Siapa sangka nulis prompt doang bisa jadi game beneran di @makefunai. Aku udah coba, hasilnya bikin ketagihan. Kamu kapan? makefun-violet-falcon-wind

3. (165 chars) — play code `makefun-jungle-backpack-firefly`

   > Nongkrong di make.fun seharian, iseng bikin mini game pakai AI dan ternyata seru banget. Kompetisinya juga ada hadiahnya, gas ikutan! makefun-jungle-backpack-firefly

4. (167 chars) — play code `makefun-mango-snowdrop-rampart`

   > Kalau kamu suka game dan penasaran sama AI, mampir ke make.fun deh. Bangun, mainin, dan menangkan bounty bareng agen AI kamu. @makefunai makefun-mango-snowdrop-rampart

## Referral

Build with me on make.fun — my referral code is `p62m1pd8`.
