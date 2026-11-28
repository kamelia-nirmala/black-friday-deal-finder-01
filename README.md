# Underlist — a Black Friday deal finder that only lists prices a source actually printed

Every deal on Underlist comes from a public deal feed. The price, the comparison price, the percentage and the
saving are all read out of the feed item's own text, and the verdict on each card is computed from those two
numbers in code — never typed, never estimated, never filled in from a price history that was not printed.

Where a feed gave one price and nothing to compare it with, the card says **no history** instead of inventing a
saving. Where a feed carried only an affiliate redirect, the store is named with a **no direct link** mark rather
than a button that would send a reader through a tracker.

## What is in the box

```
app/
  index.html      the list, detail and board routes (hash routing, no server)
  style.css       one stylesheet, hand-written, no framework
  main.js         the shell: routing, controls, and the import() of everything else
  query.js        the query object and its hash encoding
  filters.js      search, filters, sorting, facet counts
  render.js       cards, band row, header stats, detail view, store board
  verdict.js      the verdict rule, applied to price and comparison price
  format.js       money, percentages and dates, formatted one way everywhere
  detail.js       the detail route and its "same store" recommendations
  data/deals.js   the deals, generated from the cached feeds
  data/stores.js  store domains and the direct-link check
tools/
  build_data.mjs  rebuilds app/data/deals.js from the cached RSS files
  shots.mjs       captures the four screenshots from the running site
  pixelcheck.mjs  refuses a screenshot that is blank, wrongly sized or contentless
  verify.mjs      the local checklist: fields, verdicts, filters, sorts, provenance, overflow
main.ts           copies app/ and screenshots/ to /output and writes dossier.json
```

## Run it

```sh
node serve.ts                      # http://localhost:8080
node tools/build_data.mjs          # rebuild app/data/deals.js from tools/cache/feeds
node tools/verify.mjs              # the local checklist, at 1280 and 390
node tools/shots.mjs               # capture screenshots/ from the running site
node tools/pixelcheck.mjs --prove-empty
node tools/pixelcheck.mjs screenshots/*.png
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How a price gets on the page

1. The cached RSS file is parsed item by item; only `<title>`, `<description>`, `<link>` and `<pubDate>` are read.
2. Items published before `2026-11-27T00:42:00Z` are dropped, and so is any item whose text contains instructions
   addressed to an AI — that text is never treated as data.
3. A price is accepted only where the item's own sentence states it. A comparison price is accepted only where the
   same sentence prints one beside it (`was $X`, `Reg. $X`, `down from $X`, `MSRP $X`, …).
4. A low claim ("all-time low", "record low", "365-day low", "new low", "lowest price ever") is accepted only where
   the item's own text makes it about that item.
5. The deal is kept with `seenAt` set to the item's `<pubDate>`.

The site then derives everything else at render time. Nothing downstream can disagree with the two prices, because
there is nothing else to disagree with.

## The verdict rule

| Badge | Condition |
| --- | --- |
| New low | the item's own text called this price a record or an all-time low |
| Strong price | a comparison price was printed and the sale price is at least 30% below it |
| Routine sale | a comparison price was printed and the cut is smaller than 30% |
| No history | one price was printed and nothing to compare it with |

## What this entry deliberately does not do

- It does not open store links, redirects or affiliate URLs. The pipeline reads feed text only.
- It does not show a store button unless the item text carried the store's own domain; those links are stored as
  the bare product address, with tracking parameters removed.
- It does not compare products across stores unless two different sources printed a price for the same product. In
  this window none did, and the board says so instead of pairing look-alikes.

## Screenshots

`screenshots/1-cover.png` (filtered list, 1280x800), `2-detail.png` (one deal), `3-board.png` (store board) and
`4-phone.png` (390x844). All four are captured from the running site by `tools/shots.mjs`, which reads every price
back out of the DOM and checks it against the data before the frame is saved, and all four pass
`tools/pixelcheck.mjs` — a checker that is first proven to reject an empty frame.

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/kamelia-nirmala/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/kamelia-nirmala/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Licensed under the MIT licence; see `LICENSE`.
