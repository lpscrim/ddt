# Daydreamteam

Portfolio site for my own photography and visual art.

**Live:** [daydreamteam.co.uk](https://daydreamteam.co.uk) · **Built:** November 2026 · Personal project

**Case study:** [lewisscrimgeour.com/projects/daydreamteam](https://lewisscrimgeour.com/projects/daydreamteam)

## Features
- Photo projects grouped by folder and stored in Vercel Blob (helpers in `lib/blob.ts`)
- Swipeable photo modal
- Sitemap, robots and Open Graph metadata via Next.js metadata routes
- Secret-protected on-demand revalidation endpoint, so new photos appear without a redeploy

## Tech stack
Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Vercel Blob, Vercel.

## My role
Design, code and photography are all my own.

## Running locally
```bash
npm install
npm run dev     # http://localhost:3000
```
Needs your own Vercel Blob token and revalidation secret in `.env.local` (not included in the repo).
