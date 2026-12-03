# Heritage-Trails

Mobile-friendly heritage walk website for Bhubaneswar (Project 10, Group 1 / Team 3).
Product goal: mapped trails, site stories, visitor tips and feedback for at least two self-guided walks.

## Run it
Open `index.html` (the sign-in page) in a browser. No build step and no server needed.

## Sign-in (demo)
First page is the Heritage Trails sign-in: mobile number, 6-digit code, profile name (new users) and a short intro. Sign-in tries a real SMS first; if Firebase cannot send to a number (for example the free plan, which only texts test numbers), it falls back to an on-screen demo code so every Indian mobile number (10 digits starting 6 to 9) can sign in. With no Firebase config it is a front-end demo: no SMS is sent and the code is shown on screen. To send real SMS, put your Firebase web app config in `assets/firebase-config.js` (Phone sign-in enabled, `nadella31blr-we.github.io` added as an authorized domain). The name and session are kept in the browser only.

## Design
App-style layout: searchable site cards with type filters, walk cards, a full-width photo on each site page, quick-fact chips, a visit info list, an Open in Google Maps button and a trail progress bar with a Next stop button.

## Files
- `data/sites.js`: site data from the team research sheet (hours, entry, photography, dress code, trail, photo link). Add `story`, `imageCredit` per site as content is ready.
- `home.html`: Explore and Profile tabs after sign-in.
- `assets/auth.js`, `assets/login.js`, `assets/firebase-config.js`: session handling and the sign-in flow.
- Map tab: an interactive OpenStreetMap map (Leaflet) with a pin for each site that has coordinates in `data/sites.js` (`lat`, `lng`), numbered stops and dashed trail lines. Coordinates come from Wikipedia location boxes and must be checked on the map. Tribal Museum and Natural History museum have no pin yet.
- `assets/map-config.js`: paste the Google My Maps embed link here to show the map in the Map tab.
- `docs/sites-for-my-maps.csv`: the 12 sites to import into Google My Maps (APDG3-31).
- `site.html`: the reusable site page template (APDG3-28), one site per `?site=<id>`. Add `&trail=<trail-id>` to follow a walk, or `?check=1` to see missing content.
- `assets/img/`: placeholder illustrations, used if a photo link fails to load.

## Banners (US05)
Style guide from the team: forest green #223B30, sandstone #B58443, warm ivory #F6F1E5, ink #232722. Each site page shows a banner with an uppercase eyebrow, bold title and one description line. Banner files are WebP in `assets/img/banners/` (about 40 to 57 KB each). Alt text and credits are in `data/sites.js`. Brahmeswar and Bindu Sagar banners are saved but have no site data yet.

## Photos
Photo links come from the research sheet. Record each photo's credit and licence in `imageCredit` before publishing (US05 criteria).


## Sprint 1 features (all eight stories)
- US01 and US02: site data from the research sheet and a reusable site page (photo, story, hours, entry rules, previous/next). Stories are drafts written from the sheet and must be checked.
- US03: Map tab with pins, popups and directions.
- US04: Walks tab and a page for each walk (`trail.html`) with distance and time estimates, stop list and route map.
- US05: banners, alt text and credits.
- US07: Listen on every site page. A computer voice reads the story until recorded audio is added (`audio` field in `data/sites.js`, for example a Google Drive link), and the transcript is always shown.
- US08: check-in on each walk page (blank stop rejected, completion message, downloadable badge). Check-ins are kept on the device. To save them to a Google Form and sheet, fill in `assets/checkin-config.js`.
- US11: Tips tab (hours, entry, photography, dress, safety, food links) and a tip box on each site page.

## Sprint 2 features so far
- US15: Share on WhatsApp and Copy link on every walk page. The link opens that walk after sign-in.
- US10: Rate this walk (rating 1 to 5 required, comments optional) and a feedback summary page (`feedback.html`). Ratings are kept on the device. To collect every visitor's rating, link a Google Form and published sheet in `assets/feedback-config.js`.

## Sprint 1 progress
- Mon 16 to Tue 17 Nov (APDG3-28): reusable site page template with photo, story, hours, entry rules and previous/next links, redesigned with an app-style layout.
