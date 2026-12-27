# Pricing and package changelog

Every change to a published price, package, print size or print rule goes
here, newest first: what changed, the old and new value, the date and why.
Update this file in the same pull request as the `src/config.yaml` change.

This repository is **public**. Record only what the website shows. Costs,
margins, planner commission, the custom-quote formula and supplier details are
kept privately by the owners, not here.

---


## 2026-12-27 (later) — "Starting from" price, founding offer removed

| Item | Old | New | Why |
|---|---|---|---|
| Founding-client offer (`launch.founding_offer`) | "Founding-client rates for our first 10 bookings" band on Home and About | Removed | Owner's decision. |
| Launch band | Founding offer | "Photo booth packages starting from LKR 15,000" with a link to /packages | A low starting price draws more enquiries. |
| Home hero, /packages header | — | "Packages starting from LKR 15,000" (the lowest package price, worked out from config.yaml) | Same. |
| Downloadable price list | — | `public/downloads/PhotoPop-Packages.pdf`, every package on one sheet | Same prices as config.yaml. |

No package price changed.

## 2026-12-27 — Digital package (soft copies only, by the hour)

Approved by the owner on 27 Dec 2026. Goes live when `develop` is merged into
`main`, **after** the Google Form has the new package option (see
`docs/GOOGLE_FORM_SETUP.md`).

| Item | Old | New |
|---|---|---|
| Digital package | none | from LKR 15,000 for the first hour |
| Digital, each extra hour | none | LKR 7,500 |
| Digital, Friday to Sunday | none | minimum 2 hours |
| Digital prints | none | no prints (soft copies via cloud sharing within 24 hours) |
| Booking form package list | Silver first | "Digital (by the hour, no prints)" added after "Not sure yet" |

Event and wedding package prices are unchanged.

---

## 2026-12-10 — 6x2 strips by default, 6x4 upgrade, wedding series, Custom

Approved by the owner on 10 Dec 2026. Goes live when `develop` is merged into
`main`, **after** the Google Form has the new options (see
`docs/GOOGLE_FORM_SETUP.md`).

### Unchanged (on purpose)

| Item | Value |
|---|---|
| Silver | from LKR 25,000, 2 hours |
| Gold | from LKR 40,000, 3 hours |
| Platinum | from LKR 60,000, 4 hours |
| Diamond | from LKR 85,000, full day (8 hours) |
| Custom Branding add-on | LKR 10,000 |
| Premium Backdrop add-on | LKR 5,000 |
| Extended Hours add-on | LKR 7,500 per hour |

### Changed

| Item | Old | New | Why |
|---|---|---|---|
| Default print in Silver–Diamond | "Unlimited 4x6 prints on the spot" | "Instant 2x6 photo strip for everyone in the shot" | Strips are the classic keepsake and the market's entry product; 6x4 becomes the premium step. |
| Comparison row | "Unlimited instant prints" | "Instant 2x6 photo strips" | Same. |
| Pricing note | no print size | "Prints are 2x6 photo strips; 6x4 prints are an upgrade." | Same. |
| Print fair use (`pricing.print_policy`) | none ("unlimited prints") | Unlimited sessions; one print per person in the photo, up to 4 per session; extra copies LKR 150 per strip, LKR 250 per 6x4 | Stops one group reprinting the same photo many times. **Provisional** until the owner confirms the numbers. |
| Booking form, package question | 5 options | + Wedding Petite, Wedding Classic, Wedding Grand, Wedding Royal, Custom package | New packages. |
| Booking form, add-ons question | 3 options | + 6x4 print upgrade | New add-on. |
| FAQ "How fast are the prints?" | "About six seconds per photo" | "About 8 to 10 seconds per print" | Matches the booth's spec sheet. |
| FAQ "What if you run out of paper?" | "over 200 prints" | "Each roll gives 400 6x4 prints or 800 photo strips, and we carry spare rolls" | Matches the media actually bought. |
| Terms, section 3 | — | Print sizes and fair use | Same rule as the FAQ. |

### Added

| Item | Value |
|---|---|
| 6x4 print upgrade (add-on) | Silver +6,000 · Gold +9,000 · Platinum +12,000 · Diamond +18,000 (shown as "from LKR 6,000") |
| Wedding Petite | from LKR 39,000 · 3 hours · up to 100 guests |
| Wedding Classic | from LKR 60,000 · 4 hours · 100 to 200 guests · + premium backdrop, wedding props |
| Wedding Grand | from LKR 85,000 · 5 hours · 200 to 350 guests · + second frame design, priority date hold |
| Wedding Royal | from LKR 120,000 · 6 hours · 350+ guests · + second crew member, fully custom backdrop |
| Wedding prints | 6x4 thank-you frame with the couple's names and date, one per person in the photo |
| Custom package | No published price. "Talk to us" card on /packages and a "Custom package" option on the booking form. |
| FAQ | "What size are the prints?", "How many prints does each guest get?", "Do you have wedding packages?", "Can I get a custom package?" |

### Review

Review the 6x4 upgrade, wedding prices and print fair use after the first
5 to 10 events.
