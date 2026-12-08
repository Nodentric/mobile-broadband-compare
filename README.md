# Mobile & Broadband Compare — Sri Lanka

Compare Sri Lankan mobile data, bundles, home fibre and home WiFi plans
from Dialog, Mobitel, Hutch, Airtel and SLT. Pick how much data you use a
month and your budget, and it shows the cheapest plan that covers you, with
cost per GB and the monthly cost.

## What is in it

- Tabs: Mobile Data, Bundles (voice + data), Home Fibre, Home WiFi / Prepaid Broadband
- Calculator at the top: GB per month (slider), monthly budget, and use-case
  chips (Social only, YouTube / streaming, Work from home, Gaming, Night use)
- Filters by operator, prepaid / postpaid, social / YouTube / night, and sort
  by Rs per GB, total price, or speed
- Fibre section shows speed, download / upload, price ex-tax and incl-tax
  (23.5%), data cap, and best-for notes
- Every plan carries a source link (TRC approved tariff or the operator's own
  site) and a status: verified, reported, or indicative

## Prices — read this

Prices are as of **8 Dec 2026**. They change often. Plans marked
"Reported — verify" were not confirmed against the operator site; confirm
the price, validity and fair-use policy on the operator's site or app before
buying. "Unlimited" plans have a fair-use policy — speeds drop after the FUP
threshold shown.

To update a price, edit one file: `src/data/plans.js`. Do not add a plan
without a source link and a status.

Key sources: TRC approved tariffs (TRC/D/PER/25/03, TRC/D/PRO/25/07,
TRC/DBN/ST/26/02, TRC/H/ST/26/03), dialog.lk, slt.lk, hutch.lk, airtel.lk.

Airtel note: Dialog bought Airtel Lanka in June 2024 and merged it on
30 Aug 2024. The Airtel brand is still sold, its packs mirror Dialog Ultra,
and there is no separate Airtel network — coverage is Dialog's.

## Tech

Vite + React (plain JavaScript), Node. No Bun, no Muse SDK, no
`file:` dependencies. Static site — no server, no database.

## Deploy on Vercel

1. Create a GitHub repo named `mobile-broadband-compare` and push this folder.
2. In Vercel, import the repo.
3. Framework: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. No environment variables needed.

## Develop locally

```bash
npm install
npm run dev
npm run build
npm run preview
```
