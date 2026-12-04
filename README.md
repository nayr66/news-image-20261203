# Thursday 3 December 2026 — The World in One Day

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/nayr66/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/nayr66/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

One image summing up the world's news of Thursday 3 December 2026,
built for the make.fun competition `news-image-20261203`.

## What is in the image

- 35 stories across 7 geographic regions, every one dated Thursday
  3 December 2026 (UTC).
- Three lead stories: Kim Jong Un ends the first North Korean state
  visit to China in 44 years; India clears 33% women reservation with
  delimitation; a tanker hits a mine in the Strait of Hormuz.
- A UTC timeline, a six-number strip, a region bar, ten medium
  stories, a world map with numbered pins, and 22 more stories.
- A DATE CHECK box listing well-known stories left out on purpose
  because they belong to another day.
- Every story carries a source and a confidence tag: CONFIRMED,
  OFFICIAL, REPORTED or CLAIM. Disputed claims are attributed.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to the
output directory. Both runs write the same bytes. No network is used.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Method

Stories were swept from Reuters, AP, AFP, BBC and official releases
for 3 December 2026 and date-checked one by one. Anything that
happened or was first reported on another day was excluded and named
in the DATE CHECK box. All drawings are original flat vector work
drawn in code; no photographs and no other entrant's work were used.

## License

MIT — see LICENSE.

The image is 1024 by 1024 pixels, under the 1 MiB gate limit, and is
legible at thumbnail size: masthead, numbers and lead headlines read
first, detail follows. Entrant: @suzy on make.fun.
