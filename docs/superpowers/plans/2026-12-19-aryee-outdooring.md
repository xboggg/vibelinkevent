# Baby Aryee Outdooring Implementation Plan

> Executed natively in the session that wrote it. Edmund approved the build on 19 Dec 2026.

**Goal:** finish the outdooring site so it can go live on Edmund's yes.
**Architecture:** static `index.html` + `details.js`; one `api.php` storing JSON and JPEG files in a data folder; `config.php` (not in git) holds the family key and data path.
**Tech Stack:** plain HTML/JS, PHP 8.3 (GD, mbstring), Node 22 test runner.
**Spec:** `docs/superpowers/specs/2026-12-19-aryee-outdooring-design.md`

## Global Constraints
- All files in `events/aryee/`. No look change beyond the spec. Plain wording.
- Never commit `config.php` or `data/`. Nothing goes live without a yes.

## Review Focus
- Many guests behind one mobile-network address must not be blocked: 40 replies in a row succeed.
- The same number typed three ways (024…, +233 24…, 23324…) is one guest.
- Two replies at the same instant: neither is lost.
- A file that is not a picture, sent as a photo, is refused.
- Blank details (no phone, no programme) never show a broken button or empty box.

### Task 1: `api.php`
Test: `tests/api.test.mjs`. Actions via `?do=`: `state`, `image`, `rsvp`, `wish`, `photo`, `host`. Host key in header `X-Host-Key`.
- [ ] Write tests for every rule above plus key checks; run, see them fail
- [ ] Implement; run, see them pass

### Task 2: guest pages and family page
`details.js` sets `window.EVENT = {name, parents, phones:[{number,whatsapp}], venue, town, landmark, venueConfirmed, programme:[{time,title}], portraits:[]}`.
- [ ] Wire `index.html` to `details.js` and `api.php`; family page shows totals, approve/remove, download list

### Task 3: pictures
- [ ] WebP versions of baby, balloon, clouds; `og-image.jpg` 1200x630 under 300 KB; share tags

### Task 4: check
- [ ] Browser run at 360, 390, 820, 1366 wide: every page, both forms, family approval, no sideways scroll, no console errors
