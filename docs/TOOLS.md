# Tools used

**Main build tool: ILMUcode.** All code in this repo was written with ILMUcode, except what is listed below.

## Code written with another tool
Add a row the same day it happens. If there is nothing, leave the table empty.

| Date | Tool | Files | What it did | Why ILMUcode was not used |
|---|---|---|---|---|
| | | | | |

## Third-party parts
| Part | Used for |
|---|---|
| Next.js | the web app |
| Supabase | database, audio and photo storage |
| Vercel | hosting |
| ILMU API `ilmu-asr-v4.2` | voice to text |
| ILMU API `ilmu-mini-v3.3` | text to recipe card; picking which of her sentences answers a question (slice 7) |
| ILMU API `ilmu-v3.1` | comparing the child's pot photo with Mum's photos (slice 5) |
| Zod | checking the AI's reply has the right shape |
| MediaPipe Hand Landmarker (`@mediapipe/tasks-vision`) | tracking 21 points on a hand, on the phone (slice 8 only) |

Remove a row if its slice was not built.

Add any other library ILMUcode installs.
