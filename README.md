# Media captioning demo

A built copy of a 2022 captioning report app, running on made-up data. The source is not in this repo: it is on the
owner's computer.

On 31 December 2026 the line "A concept, shown with sample data." was removed from the built file only. Remove it
from the source too before building again, or it will come back.

## Sample or live data
All data is inside the built files, and no outside service supplies it, so there is nothing to fall back from.

`LIVE_DATA_URL` in `data-mode.js` is the switch for the Beta tag and the "Beta mode: mock data" banner. The built app
does not read it yet: its data is inside the files, so live data needs a change in the source and a new build.
Do not set the switch before then, or made-up data would show without a label.

To go live:
- **Backend:** the original app's API, on a host. It must hold the YouTube and Vimeo keys; they cannot be in the site.
- **Sign-in:** the login is for show. A real one is needed before any real data is used.
- **Cost:** hosting may cost money and needs the owner's approval.
- **Open decisions:** whether it should be live at all, and Harvard's permission to use its data and name.
