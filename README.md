# Agak-Agak

A Malaysian family recipe book. A child away from home asks "Mak, how do you cook
this?". Mum answers by voice. Jom Bina entry.

**What is live:** asking (the Tanya Mak request), sharing the question over
WhatsApp, recording Mum's voice (120 s max, or upload an existing voice note), and
playing it back. The recipe card — Mum's words turned into steps you can use at
the stove — is coming in the next slice.

## Repo layout

| Path | What it is |
|---|---|
| `agak-agak.md` | The full spec. Must stay at the repo root — the build prompts read it from there. |
| `docs/` | `PROMPTS.md` (one prompt per slice, with progress ticks), `PROOF.md`, `START-HERE.md`, `TOOLS.md` |
| `frontend/` | The app: Next.js (App Router, TypeScript) + Supabase. See `frontend/README.md` to run it. |

**What is live: Slice 1 — ask, share, record, play.** Family link with "Saya Mak /
Saya anak" role choice, the Tanya Mak request, WhatsApp share, Mum's voice recording
(120 s max, or upload an existing voice note), and playback through expiring signed
URLs. Later slices are in `docs/PROMPTS.md`.

## Working on the frontend

```bash
cd frontend
npm install
npm run dev            # needs Supabase env in .env.local (see frontend/README.md)
AGAK_DEV_MOCK=1 npm run dev   # no database — walks the UI with seeded mock data
```

The dev mock is in-memory and automatically off in production builds; it never
touches real Supabase credentials.

All code is written with ILMUcode — see `docs/TOOLS.md`. Never commit keys;
`.env.local` is gitignored.
