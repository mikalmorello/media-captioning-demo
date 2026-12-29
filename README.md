# Accessible Media Analytics (demo)

A tool for auditing media channels: which videos and tracks have captions or a transcript, which do not, and roughly what it would cost to caption the rest.

**All data is made up.** The channels, videos, dates, numbers and the caption rate are invented and labeled as sample data in the app. The demo has no sign-in, keys or outside connections; the built page tells the browser to block any.

## Run it

```
npm install
npm run dev      # local site
npm test
npm run build    # writes dist/
```

Set `BASE_PATH=/repo-name` when building for GitHub Pages. The deploy workflow does this itself.

## How it is put together

- `src/data/`: the mock data, and the four functions the app gets all its data from (`listChannels`, `getChannel`, `addChannel`, `refreshChannel`)
- `src/lib/analytics.js`: filters, totals, the cost estimate and the CSV export
- `src/pages/`, `src/components/`, `src/styles/`: the screens

"Add channel" and "Refresh data" act on sample data kept in the browser tab, and look nothing up.

## Running it live

There is no live mode. It would take:

1. A small backend that holds the platform keys, calls the YouTube, Vimeo and SoundCloud APIs, and returns the same shapes as `src/data/`. Keys cannot go in this site, because anything built into a page can be read by visitors.
2. Real sign-in, checked by that backend.
3. A database for saved results, since platform APIs limit how often they can be called.
4. A build setting that chooses live or mock data, falling back to the labeled sample data when a request fails.

Check current API terms and prices, and the hosting cost, first.
