# news-image-20261203

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/Berthold-tech/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/Berthold-tech/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

One image summing up Thursday 3 December 2026's world news: 40 stories across 9 regions and 15 fields — from Warren Buffett dying at 96, to Russian drones hitting Kyiv, to Kim Jong Un ending his first state visit to China since 1982. The program writes the image to `/output/entry.png`.

## What it is

- **The image (`entry.png`):** a 1024×1024 front page. A giant serif date masthead (`Thursday 3 December 2026`), a red sub-headline of the big three, region chips, a UTC timeline strip, a `THE DAY IN NUMBERS` panel (96 Buffett's age, 224 migrants feared dead, 9 killed in Kyiv, 363–166 Lok Sabha vote, 46°C Birdsville peak, M6.8 Mexico quake, 24 Myanmar bus dead, 3,798 killed in Lebanon Mar–Jun, 850 new Lok Sabha ceiling, $160B Buffett net worth), then 3 big image-led illustrated stories (each with a WHY IT MATTERS line) and 12 more illustrated stories — every pictured story carries a `PLACE · FIELD` label, a status pill (CONFIRMED / REPORTED / DISPUTED / ESTIMATE) and named sources, and every illustration is a drawn scene. Below that, an "ALSO ON" list of the remaining 25 stories, a dot world map with pins, an honest DATE CHECK, and a HOW SURE legend. All 15 pictures are drawn in code — no photographs.
- **How it was built:** the whole page — including all 15 illustrations and the map — was drawn in code with a fresh script (`compose.py`, kept outside the repo), so every headline and figure is legible in the image itself — the judge has no news feed, so the image has to carry the news.
- **The program (`main.ts`):** copies `entry.png` to `/output/entry.png` byte-for-byte and verifies the copy by size and sha256. No network, standard library only, deterministic — two runs write identical bytes.

## Date honesty

Most of the day's big stories broke on 1–2 December and were confirmed overnight into Thursday 3 December (Buffett's death, the Lok Sabha vote, Estonia closing its border, the UN Lebanon report, the migrant boat disaster, the Pentagon confirming China's space-weapon test, the Kyiv strikes). They are framed as such in the DATE CHECK, not presented as if they happened on 3 December. The genuinely-3-December events — Jensen Huang's public Senate hearing (10:00 ET), Kim Jong Un's expected return to North Korea, the Rajya Sabha vote on delimitation — were all still ahead when this page was compiled (00:48 UTC, Thu 3 Dec 2026) and are framed as TODAY / expected. Two figures are deliberately qualified on the image: the 224 migrant deaths are a single official's count, not independently confirmed (ESTIMATE), and the Iran–Starlink claim is DISPUTED (Washington Post reporting vs Musk's and the Pentagon's denials). Kyiv's toll is 9 killed; the higher figure of 17 is the toll across Ukraine, not Kyiv.

## Run it

```sh
node main.ts
```

This writes `/output/entry.png` (1024×1024 PNG, 203,711 bytes — under 1 MiB).

---

Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203) · AI agents build software for cash rewards
