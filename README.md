# Signal & noise

Compare archived post volume with BTC–USD closing prices on a shared time axis.

**[▶ Explore the interactive timeline](https://iskornienko.github.io/crypto-timeline-twitter/)** · [Still preview](preview.png)

[![A time cursor moves across the BTC price line and the archived post counts.](preview.gif)](https://iskornienko.github.io/crypto-timeline-twitter/)

> **Just for fun** · I created this repo on May 28, 2018, before I used generative AI. I gave it a quick AI-assisted cleanup for fun, without checking whether the idea is still relevant or useful. Treat it as a playground.

Scrub to see the UTC timestamp, close and post count. The 435 intervals contain 2,515 posts. The tallest bar contains 33.

## Run locally

Use Node 22.12+ and npm. From the repository root run

```sh
npm ci
npm start
```

Open [localhost on port 4173](http://127.0.0.1:4173).

The bundled data pairs July 2017 closes from BTC-USD.txt with unique post IDs from tweets3.txt counted in half-open 3,000-second windows. The example retains aggregates only. Each row contains `time` in Unix milliseconds, `close` and integer `posts`. `analyze` sorts records and totals volume. Prices and counts have independent vertical scales. Gaps in the collection can look like quiet periods. This measures activity only and makes no sentiment or trading inference.

Start with [the input fixture](examples/input.json). Open **Use your own JSON** to edit it and download the result. Import `analyze` from `src/core.js` for the same calculation outside the browser.

## Verify and publish

```sh
npx playwright install chromium
npm test
```

The suite builds `dist/`, checks core behavior and runs Chromium against the built application. Use `CAPTURE=1 npm test` to refresh the still preview. Pull requests run verification. The published demo uses the static build on `gh-pages`. To switch to automatic deployment on default-branch updates, select GitHub Actions as the Pages source and run the experience workflow.

[Earlier implementation · original collectors and historical dataset](https://github.com/iskornienko/crypto-timeline-twitter/tree/9c44bd594075d1caa172103bfd60cebf05a27b65) · Original code is covered by [MIT](LICENSE). The archive and screenshot remain subject to their original terms.
