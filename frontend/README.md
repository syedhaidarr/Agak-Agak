# Agak-Agak — the app

A Malaysian family recipe book. A child away from home asks "Mak, how do you cook this?".
Mum answers by voice. Her words become a recipe card the child can use at the stove.

This folder holds the app. The spec is at the repo root (`../agak-agak.md`) and the
prompts and progress are in `../docs/PROMPTS.md`. All commands below run from here.

## What is live

**Slice 1 — ask, share, record, play.**

- `GET /f/<code>` — the family book: choose "Saya Mak" or "Saya anak" plus a nickname
  (kept in the browser), a "Tanya Mak" request form, and the book's contents with each
  recipe's real status. For Mak, the requests waiting for her answer come first.
- `GET /f/<code>/r/<id>` — one request. Mum records a clip (MediaRecorder, auto-stop at
  120 s, live timer) or uploads an existing voice note. The saved clip is immediately
  playable through an expiring signed URL. The child gets a WhatsApp share button for the
  request link.
- Wrong family code shows nothing.

Mum's words and recordings get the most space. Voice-to-text, recipe cards, feel-words,
Mata Mak, the demo book and the front page come in later slices (`../docs/PROMPTS.md`).

## Stack

Next.js (App Router, TypeScript), Supabase (Postgres + Storage, private buckets), Vercel.
All code written with ILMUcode — see `../docs/TOOLS.md`.

## Run it locally

1. `npm install`
2. Create a Supabase project.
3. In Supabase SQL editor, run `supabase/migrations/0001_slice1.sql`.
4. In Supabase Storage, create a **private** bucket named `clips`.
5. Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API)
6. `npm run dev`, then seed one family: `node scripts/seed-family.mjs "Keluarga Kami"`
   (it prints the private family link).
7. Recording needs `https` on a phone — deploy to Vercel and test from there.
   Set `PUBLIC_APP_URL` (for example `https://agak-agak.vercel.app`) in `.env.local`
   and in Vercel's environment variables, so WhatsApp share links are correct.

## Tests

`npm test` — pure-function unit tests (`tests/`), no network.

## Dev-only mock (no database)

To walk the UI without Supabase: `AGAK_DEV_MOCK=1 npm run dev`, then open
`/f/testcode123`. An in-memory mock (`src/lib/mock-db.ts`) serves two seeded recipes
(a long dish name and an answered one) and accepts uploads at `/mock-upload/*`.
It is disabled automatically whenever `NODE_ENV=production`, and real Supabase
environment variables always take precedence. Never enabled on Vercel.
