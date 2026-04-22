# Fiestaware Tracker

A Progressive Web App for cataloging a personal Fiestaware collection.
Works on iPhone and Android, hosted free on GitHub Pages, with a shared
Supabase backend so two users can edit the same collection from different
phones.

## Features (Phase 1)

- Add / edit / delete pieces with photo, dish type, color, condition, quantity,
  era (vintage vs. post-1986), season/holiday (Halloween, Christmas, Easter,
  user-added), retired & limited-edition flags, paired color schemes, personal
  memories, flag-to-sell, acquisition info, storage location, backstamp/markings.
- Known sold-price history array (price + date + URL + notes) per piece.
- Current-value rollup with optional per-piece override.
- Browse with search, filter (by color, dish type, era, value status, flags),
  and sort.
- Three one-tap lookup links per piece: eBay Sold, eBay Research/Terapeak,
  Worthpoint.
- CSV export of the full collection for appraisers & insurance.
- PWA: installable to home screen on iPhone and Android, works offline for
  already-viewed photos.

## Roadmap (Phase 2)

- Price-history line charts per piece.
- Richer aggregate dashboard (filters, breakdowns by era, retired, flag-to-sell).
- Claude photo autofill — send a photo to a Supabase Edge Function that proxies
  the Anthropic API (the stub is already in `supabase/functions/claude-vision`).
  The Anthropic key lives server-side as a Supabase secret; it never ships in
  the browser.

## First-time setup

Start with **[SETUP.md](./SETUP.md)** — a step-by-step walkthrough for Supabase,
GitHub, and deployment.

## Local development

```bash
cp .env.example .env            # fill in VITE_SUPABASE_URL and ANON key
npm install
npm run dev                     # http://localhost:5173
```
