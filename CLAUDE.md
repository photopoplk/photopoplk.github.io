# CLAUDE.md — PhotoPop website

Marketing site for **PhotoPop**, a photo booth rental business in Colombo,
Sri Lanka. Live at https://photopoplk.github.io (custom domain `photopop.lk`
not registered yet). Read `README.md` before changing code; owner-facing steps
are in `docs/LAUNCH_GUIDE.md`.

> **This repository is PUBLIC.** Everything committed — including history —
> can be read by anyone. See "Hard rules" below.

## Stack and commands

Astro 7 (static output) + Tailwind 4 (`@tailwindcss/vite`, tokens in
`src/styles/global.css`), DM Sans. Node 22 (`.nvmrc`). No server, no secrets.

| Command | What it does |
|---|---|
| `npm ci` | Install (cloud sessions do this automatically via `.claude/settings.json`) |
| `npm run dev` | Dev server on http://localhost:4321 |
| `npm run build` | Production build into `dist/` — **run before every commit**; it must pass |
| `npm run photos:clean` | Strip GPS/camera metadata from photos (lossless) — **run before committing any photo** |
| `npm run brand` | Regenerate logo, favicon, icons and link-preview card from `brand/` |
| `npm run form:fields` | Read the live Google Form's questions (needs network access to docs.google.com) |
| `npm run preview:bundle` | One-file preview of the built site in `preview/` (not deployed) |

## Where content lives — edit data, not pages

- `src/config.yaml` — contact details, packages, prices, comparison table,
  add-ons, launch state, booking form fields, SEO. Most changes belong here.
- `src/data/gallery.json` — gallery order, captions, alt text, categories.
- `src/assets/photos/` — site photos. A `.jpg` beats the `.svg` placeholder of
  the same name. The build resizes to WebP and drops originals from `dist/`.
- `src/pages/*.astro` — page copy that isn't in config (FAQ, Terms, Privacy, About).
- `brand/` — logo and favicon masters.
- `src/i18n/` — Sinhala (`/si/…`) and Tamil (`/ta/…`) versions of the site.
  Words from config.yaml are translated in `config.si.yaml` / `config.ta.yaml`
  (same order and length as config.yaml; prices, IDs and Google Form values
  always come from config.yaml). Page copy sits in each page as `{ en, si, ta }`;
  shared button and menu words are in `src/i18n/ui.ts`. Customer pages live in
  `src/pages/[...lang]/`. Terms and Privacy stay English-only. When you change
  English copy, change the Sinhala and Tamil next to it in the same commit.
  Write the Sinhala and Tamil from the meaning of the English, the way a Sri
  Lankan business writes to customers today, never word for word. Sinhala is
  friendly spoken style ("බුක් කරන්න", "කොටේෂන් එකක්", "ඇඩ්වාන්ස්") with the
  English words people actually use. Tamil is Sri Lankan Tamil (மணித்தியாலம்,
  திகதி, தெரிவுசெய்யுங்கள், முற்பணம், விலை விபரம், இலக்கம்), not Indian Tamil.
- `public/downloads/PhotoPop-Packages.pdf` — the all-packages flyer offered
  for download on /packages and in the footer. Rebuild it whenever a price or
  package changes.

## Branches and publishing

- `develop` = work branch; GitHub Actions only **builds** it.
- `main` = live site; every push to `main` **deploys** to GitHub Pages.
- **Cloud / agent sessions:** branch off `develop`, push that branch, and open
  a pull request **into `develop`**. Never push to `main`, never open a PR into
  `main`, never merge anything. The owner reviews, merges into `develop`, and
  publishes by merging `develop` into `main`.
- Commit author for this repo is `PhotoPop LK` (the `photopoplk` GitHub account).

## Hard rules

1. **Founders stay anonymous.** Never add personal names, personal email
   addresses, personal social accounts, home locations or local computer paths
   to any file, commit message or PR. `about.show_team` stays `false` and the
   `about.team` entries stay blank until the owner says otherwise.
2. **No fabricated social proof.** PhotoPop is pre-launch. No invented event
   counts, reviews, testimonials or ratings. `launch.pre_launch: true` keeps
   those components hidden; only the owner flips it, with real numbers.
3. **No review/rating structured data, ever** (`aggregateRating`, `Review`) —
   Google does not allow self-serving review markup.
4. **Services not offered** — do not add back: 360 video booth, digital guest
   book, live social display, dual/second booth, USB drive of photos.
   PhotoPop has **one booth**.
5. **Facts that must stay consistent everywhere:**
   - Every package includes an on-site PhotoPop operator for the whole event
     (Diamond and Wedding Royal add a second crew member).
   - Every event and wedding package includes unlimited photo sessions with
     instant prints at the booth **and** cloud photo sharing within **24 hours**
     (WhatsApp-friendly — don't promise direct WhatsApp delivery).
   - Print size: Silver/Gold/Platinum/Diamond print **2x6 photo strips**;
     6x4 is a paid upgrade (+6,000 / +9,000 / +12,000 / +18,000). Wedding
     packages (Petite, Classic, Grand, Royal) print **6x4** thank-you cards.
   - Print fair use (`pricing.print_policy`): one print per person in the
     photo, up to 4 per session; extra copies have a price. Don't write
     "unlimited prints" without that context.
   - Digital (added 2026-12-27) has **no prints**: soft copies only, from
     LKR 15,000 for the first hour, LKR 7,500 each extra hour, minimum 2 hours
     Friday to Sunday. Never call it an app or a second booth.
   - Prices are shown as "from LKR …" — never exact totals. Base prices
     Silver 25,000 / Gold 40,000 / Platinum 60,000 / Diamond 85,000 are fixed;
     change them only when the owner says so.
   - The Custom package never shows a price or the quote formula. Costs,
     margins, planner commission and supplier details stay out of this repo.
   - Log every price change in `docs/pricing-changelog.md`.
6. **Gallery photos are AI-made illustrations** until real event photos exist.
   `"illustrative": true` in `gallery.json` keeps them labelled as such; set it
   to `false` only when every gallery photo is from a real PhotoPop event.
7. **Booking form must match the Google Form.** Each `entry` ID and option text
   in `booking.form_sections` must match the live form exactly, or Google
   silently drops the answer. See `docs/GOOGLE_FORM_SETUP.md`.
8. **Colours:** use the tokens in `global.css`. Buttons and small pink text use
   the darker brand pink (WCAG AA with white); the light logo pink is for large
   text and icons only.
9. Keep the site static — no adapter, server, API routes or secrets.
10. The site shows the lowest "starting from" price (`lowestPrice()` in
    `lib/config.ts`, today Digital's LKR 15,000) on the home page, /packages
    and the launch band. There is no founding-client offer any more.

## Before you finish

1. `npm run build` passes.
2. Search your diff for anything that breaks rule 1 (names, emails, paths).
3. Commit with a clear message, push your branch, open the PR into `develop`.
