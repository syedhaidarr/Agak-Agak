# Agak-Agak

Jom Bina entry. Submit by **Tue 8 Dec 2026, 11:59am** (T&C 9.1). Last commit by **Mon 7 Dec, 11:59pm** (the site says commits count "between 1 and 7 Dec").
This file is the spec. ILMUcode reads it and writes the code. `PROMPTS.md` has one prompt per slice.
Version 3 (5 Dec, night): Mum's senses. Mata Mak, Suara Mak and Tangan Mak replace Alat Mak and Dah masak from version 2.

## In one line
A child away from home asks "Mak, how do you cook this?". Mum answers by voice. Agak-Agak turns her answer into a recipe card that keeps her words, and brings her eyes, her voice and her hands to the child's stove.

## Where we are, and what will really ship
Checked on Sat 5 Dec, 9pm: there is no Agak-Agak repo in Marcus's GitHub account (teammates' accounts were not checked), and no pair is named. ATOX runs until Sun 6 Dec, about 4:30pm. That leaves Sunday evening and Monday to build.

All three senses will not fit. Build in this order. The last column says whether we could submit if we stopped there.

| Order | Slice | Stop here and we can still submit? |
|---|---|---|
| 1 | Ask, share, record, play | No |
| 2 | Voice to text | No |
| 3 | Recipe card | **Yes: smallest entry, once slice 6 is added** |
| 4 | Feel-words | Yes |
| 5 | **Mata Mak** (hero) | Yes: this is the entry we aim for |
| 6 | Demo book, sample photos, daily cap | Needed for any submission. If Monday 3pm arrives, do this before anything else |
| 7 | Suara Mak | Bonus |
| 8 | Tangan Mak | Bonus. Most likely left for Finals Day in January |

**Rule for claims:** "it runs and does what it claims" is 40% of the score. The README, the video and the form may only name a sense that is live on the Work Link. See "What we say about it".

**The real-user 30% does not wait for the code.** The pair must be named by Sunday noon, Mum's voice note must exist by Sunday night, and the child must cook by Monday dinner. See "Days".

## Who it is for
Two real users, both outside the team. **Neither is named yet.**
- **The asker:** a son, daughter, sibling or housemate who misses a home dish, cannot cook it, and has a kitchen they may use this weekend.
- **Mum (or grandma):** she answers. She must explain cooking in **English, Bahasa Malaysia or Mandarin** (mixing is fine). ILMU's speech model supports only these three.
- **The problem, in their words:** blank until we ask them. This sentence, not the statistics below, is what the judges score. Ask: "What goes wrong when you try to cook her dish?"

## Problem statement
A Malaysian home recipe is not written down. It lives in the cook. Mum says "santan agak-agak, tumis sampai naik minyak, garam secukup rasa", and every one of those phrases points to something only she can sense: what the pot looks like, how much her hand holds, when she would say "dah".

A child learns those by standing next to her. When the child moves out for university or work, the standing-next-to-her stops. What is left is a phone call from the kitchen: "Mak, dah ke belum?" Mum cannot see the pot. The dish comes out wrong, and after a few tries the child stops cooking it.

Tools that turn a spoken recipe into text (Motherly Recipes, Flamy) keep the words and lose the senses. A card that says "sampai naik minyak" is correct and still useless to someone who has never seen oil split.

**So the problem is not missing words. It is missing senses: her eyes, her hands and her voice are not at the child's stove.**

### Evidence (every line opened on 5 Dec 2026; links under "Sources")
| # | Fact | Source | What it does and does not show |
|---|---|---|---|
| 1 | 634,706 students were enrolled in public universities and 629,835 in private institutions in 2025: 1,264,541 together. | Ministry of Higher Education, *Statistik Pendidikan Tinggi 2025*, chapter 1 | The size of the group that leaves home to study. It does not say how many live away from home; no official figure for that was found. |
| 2 | People aged 65 and over rose from 8.0% of the population in 2025 to 8.4% in 2026. Median age rose from 31.3 to 31.7. Population 34.4 million. | DOSM, *Current Population Estimates 2026* | The people who hold these recipes are getting older. |
| 3 | In Malay families, food knowledge passes by "observation, be a helper, received instruction and task from the mothers". Five mother and daughter pairs, Klang Valley, interviews. | Nor et al., 2012, *Procedia – Social and Behavioral Sciences* 50, 79–88 (abstract read) | The knowledge moves by being in the kitchen with her. A small qualitative study, not a national number. |
| 4 | "The deskilling of the younger generation in producing traditional dishes especially festive food is a threat to the continuity of Malay culinary tradition." Festive food is "primarily the responsible of the older generation with minimal interest and involvement by the younger generation". | Sharif et al., 2018, *Asian Journal of Quality of Life* 3(10), 79–88 (PDF read) | Researchers at UiTM name the same gap. Four families observed. |
| 5 | "There is concern that the traditional food knowledge might vanish and difficult to reconstruct." | Sharif et al., 2018, *Asian Journal of Behavioural Studies* 3(11), 15–25 (PDF read) | Once the cook is gone, the recipe is hard to rebuild. |
| 6 | 120 adults were asked to take "a handful" of nuts. The median handful was 36.3 g, a "small handful" 16.7 g and a "large handful" 61.3 g. | Brown et al., 2021, *Int. J. Environ. Res. Public Health* (abstract read) | "A handful" is not one amount. New Zealand, nuts only. The authors did not measure hand size. |
| 7 | "Breakfast culture in Malaysia" was inscribed on UNESCO's Representative List of Intangible Cultural Heritage in 2024. UNESCO's page says the culture "has been passed down from generation to generation". | UNESCO ICH, file 02113 | Malaysian home food is recognised heritage, and passing it down is part of what is recognised. |

**Do not say these:**
- A national percentage of young Malaysians who cannot cook their family's dishes. One search found none.
- Anything about studies of "agak-agak" itself, or of Chinese or Indian Malaysian families. We did not search for these. Studies 3 to 5 are about Malay families only.
- "First" or "only".

## The insight
"Agak-agak" is not a missing number. It is Mum's senses.
- **Her eyes:** "sampai naik minyak", "sampai garing", "warna perang".
- **Her voice:** you call her from the kitchen: "Mak, lepas ni masuk apa?"
- **Her hands:** "segenggam", "secekak".

**We capture her senses and bring them to her child's stove.** We do not guess amounts, and we do not ask her to weigh anything.

## How it works
1. **Ask.** The child opens the family link, taps **Tanya Mak** and types one line: "Mak, sambal tumis tu macam mana?". The app gives a WhatsApp share button that sends Mum a link to that request.
2. **Answer.** Mum opens the link and sees "Anak nak belajar: sambal tumis". She taps **Rakam** and explains it the way she would on the phone. Clips are short (up to 2 minutes). She can add more clips, or upload a voice note she already recorded.
3. **Card.** In about 10 seconds there is a recipe card: dish name, ingredients, steps, her tips. Her feel-words stay as she said them and are highlighted. Tapping one shows a plain explanation from our word list. Amounts she did not say show as "agak-agak", never as invented grams.
4. **Mata Mak: her pot (optional, any time).** If Mum cooks the dish, she taps the camera on a step, picks **Belum**, **Dah** or **Terlebih**, and snaps her pot. A photo sent on WhatsApp can be uploaded from the gallery instead. These are her reference photos.
5. **Mata Mak: the child's pot.** While cooking, the child taps the camera on a step ("Dah macam Mak punya?") and snaps the pot.
   - If Mum has a **Dah** photo for that step: the AI looks at her photos and the child's photo together and answers **Belum**, **Dah** or **Terlebih**, with one line on what it sees ("Minyak belum pecah, warna masih merah terang"). Her photo is shown beside the child's.
   - If she has none yet, or the AI is unsure: the photo goes to Mum. She taps Belum, Dah or Terlebih on her phone. The child's screen updates by itself.
   - Every photo Mum has judged becomes a reference. The app learns her eye from her own verdicts, and Mum's verdict always wins over the AI's.
6. **Suara Mak.** The child holds the **Tanya** button and asks aloud: "Lepas ni masuk apa?". The app finds the sentence where Mum said it and plays **her own recording** of that sentence. If she never said it, the app says so and offers to ask her on WhatsApp. No AI voice.
7. **Tangan Mak.** Once, Mum and the child each lay a hand flat on an A4 sheet and point the camera at it. The phone tracks 21 points on the hand and measures it. Wherever a card says "segenggam", the child sees "lebih kurang ½ genggam kau (anggaran)".

Anything on a card can be edited if the AI heard it wrong.

## What the AI does, and what it does not
| Step | Done by | If the AI is down or wrong |
|---|---|---|
| Voice to text | ILMU `ilmu-asr-v4.2` | Her audio is saved and playable; text can be typed |
| Text to recipe card | ILMU `ilmu-mini-v3.3` | Card can be typed by hand |
| Finding and explaining feel-words | A fixed word list in our code | Still works |
| Mata Mak verdict | ILMU `ilmu-v3.1` with images, checked by a plain-code rule | The photo goes to Mum; her tap is the answer |
| Suara Mak: which sentence answers | ILMU `ilmu-mini-v3.3` picks from her numbered sentences | The child scrolls her sentences and taps one to hear it |
| Suara Mak: the voice | Her own recording, cut at her pauses by plain code | Play the whole clip |
| Tangan Mak: hand points | MediaPipe Hand Landmarker, on the phone | The card shows "segenggam Mak" with no conversion |

## Rules the AI must follow
1. It only reorganises or points to what Mum said or showed. It never adds an ingredient, step or amount she did not say.
2. **No invented numbers.** Not grams, not minutes, not temperatures. Mata Mak says "Belum. Tunggu dulu, lepas tu snap lagi", never "tunggu 2–3 minit". (The first sketch had "2–3 minit". It is removed.)
3. Mata Mak's reason describes only what is visible: colour, oil, texture, bubbles.
4. Suara Mak never speaks for Mum. No sentence of hers that answers means the app says "Mak tak sebut pasal ni."
5. An AI verdict with none of Mum's photos behind it is labelled **"Tekaan AI, bukan mata Mak"**.
6. Tangan Mak's result is always labelled **"anggaran"** (an estimate).

## Starter word list (draft: read it to her once and fix what she disagrees with)
`kind` decides what the word does on the card: **look** shows the camera (Mata Mak), **hand** links to Tangan Mak, the rest only explain.

| Her word | Plain meaning | Kind |
|---|---|---|
| sampai naik minyak / pecah minyak | cook the paste until the oil separates and rises | look |
| sampai garing | until crisp | look |
| sampai perang / keperangan / kekuningan | until brown / golden | look |
| sampai pekat / likat | until thick | look |
| sampai layu (bawang) | until soft and limp | look |
| sampai kering / kuah kering | until the gravy dries | look |
| segenggam / secekak | a handful | hand |
| secubit | a pinch | amount |
| agak-agak | by feel, an estimate | amount |
| secukup rasa / secukupnya | to taste | amount |
| seulas (bawang putih) | one clove | amount |
| sebatang (serai) | one stalk | amount |
| sehelai (daun pandan) | one leaf | amount |
| sampai naik bau / wangi | until it smells fragrant | smell |
| api perlahan / api kecil | low heat | heat |
| 少许 / 适量 | a little / a suitable amount | amount |

## Language rule
The app, the cards and the demo video are in **English or Bahasa Melayu** (T&C 9.3). If she speaks Mandarin, the card is written in English or BM and her Mandarin words are kept beside it.

## Privacy and consent
- Tell both of them it is for a hackathon. Get Mum's yes for: using the app, her voice in the video, her pot photos, and which recipes may be shown. Get the asker's yes for appearing in the proof. Messages are in `PROOF.md`.
- **Two books.** The private family link is never given to judges. A separate **public demo book** holds only the recipes, voice and photos she agreed to share.
- We keep: a nickname, her voice clips, recipes, photos of pots, and (slice 8) two hand measurements in millimetres. Nothing else. No IC, no health, no bank, no religion.
- Pot photos show the pot only. No faces, no people.
- **The child's spoken question is turned into text and not saved.**
- **The hand image never leaves the phone.** Only hand length and palm width are saved. Use a plain A4 sheet as the size reference. Never a MyKad or bank card.
- Our reading, not legal advice: voice and hand measurements are personal data. If unsure about T&C 16.2, ask in the Discord questions channel before building slice 8.
- API keys stay on the server, never in the page or in GitHub.

## Build (in ILMUcode)
- **T&C 8.2: the Build must be made using ILMUcode.** ILMUcode writes the code from the prompts in `PROMPTS.md`. If any other tool writes code, log it in `TOOLS.md` the same day.
- **Stack:** Next.js (App Router, TypeScript) on Vercel, Supabase for the database, audio and photos.
- **Not building:** accounts, search, serving-size scaling, shopping lists, nutrition, Alat Mak (tool photos), Dah masak (learned amounts), embeddings search, AI voice.

### Slices, in this order. Each one ships on its own.
1. Family link, **Tanya Mak** request, WhatsApp share, record or upload a clip, play it back.
2. Voice to text, shown and editable.
3. Text to recipe card, editable, with the grounding check.
4. Feel-words highlighted and explained. Look-words get a camera button.
5. **Mata Mak:** reference photos, the child's photo, AI verdict, Mum's verdict.
6. Public demo book with sample photos, the front page and the daily cap.
7. **Suara Mak:** her clips cut into sentences, ask by voice, her recording answers.
8. **Tangan Mak:** hand measuring and the handful conversion.

## Technical design

API facts were read from docs.ilmu.ai on 5 Dec 2026. Nothing here has been run yet.
Base URL `https://api.ilmu.ai/v1`. Header `Authorization: Bearer $ILMU_API_KEY`. Default limit: 60 requests a minute per model. Only successful requests are billed.

### Parts
```
Phone browser (Next.js page)
  | record a clip (MediaRecorder) or pick an audio file; snap a pot
  | cut a clip at her pauses (Web Audio, slice 7); track a hand (MediaPipe, slice 8)
  | upload straight to Supabase Storage with a signed upload URL
  v
Next.js route handlers on Vercel (server, holds the keys)
  | speech to text, transcript to card, photo verdict, pick her sentence
  | then our own checks in plain code
  v
Supabase Postgres (families, recipes, clips, looks, segments, hands, usage)
Supabase Storage (private buckets "clips" and "photos")
```
- **Route handler:** a small server function in Next.js. The browser calls it; it can keep secrets.
- **Signed URL:** a temporary link that lets one file be uploaded or shown without making the bucket public.

### 1. Who is who, without login
- The family link is `/f/<code>`. On first open the page asks "Saya Mak" or "Saya anak" and a nickname, and keeps the answer in the browser (`localStorage`).
- `// shortcut: role is trusted from the browser, upgrade to real accounts if strangers ever share a book.`
- A request link is `/f/<code>/r/<recipeId>`. The share button opens `https://wa.me/?text=<message with the link>`, so we send nothing ourselves.

### 2. Recording in the browser
- `navigator.mediaDevices.getUserMedia({ audio: true })` then `MediaRecorder`.
- Pick the format with `MediaRecorder.isTypeSupported`: `audio/webm;codecs=opus` (Android Chrome) or `audio/mp4` (iPhone Safari). ILMU accepts both.
- ILMU reads the format from the **file name extension**, so name the file `.webm` or `.m4a` to match. A wrong extension returns `400 asr.invalid_file_format`.
- Stop automatically at 120 seconds. Show a timer.
- Fallback: `<input type="file" accept="audio/*">` for a voice note she already recorded.
- A phone that locks its screen stops the recording. Keep clips short and say so on screen.

### 3. Upload (audio and photos)
- Browser asks the server for a signed upload URL (`createSignedUploadUrl`), then uploads the file directly to Supabase Storage. It does not pass through Vercel, whose functions reject request bodies over about 4.5 MB.
- Photos: `<input type="file" accept="image/*">`. Add `capture="environment"` for the child's pot (camera opens at once). Leave it off for Mum, so she can also pick a photo from her gallery.
- Shrink every photo in the browser with a canvas to 1024 px on the long side, JPEG quality 0.8, before upload.

### 4. Speech to text
`POST /audio/transcriptions` as `multipart/form-data`.

| Field | Value |
|---|---|
| `file` | the clip, with the right extension. Accepted: flac, m4a, mp3, mp4, mpeg, mpga, ogg, wav, webm. Request body up to 25 MB. |
| `model` | `ilmu-asr-v4.2` |
| `language` | a hint: `ms`, `en` or `zh`. It is not auto-detected. Test whether mixed speech is better with the hint or without it. |
| `prompt` | a short hint that biases the model toward words it should expect: the dish name, our feel-word list, common ingredients (santan, serai, belacan, asam keping). |
| `response_format` | `json` → `{"text": "..."}` |

- **There are no sentence or word timestamps.** `verbose_json` returns one segment for the whole clip, and `timestamp_granularities` is ignored. This is why slice 7 cuts the audio itself (part 11).
- The docs say to allow up to 120 seconds and suggest a client timeout of 180 seconds. Set the route's `maxDuration` and check Vercel's current limit for our plan. Not verified.
- Errors to handle: `402` (no credit; the docs show both `insufficient_quota` and `billing.no_allocation`), `429` with header `x-ilmu-error-code: rate_limit.exceeded` (wait for `Retry-After`), `413` (file too big).
- On failure the clip stays as "audio only" with a **Try again** button.

### 5. Transcript to card
`POST /chat/completions`, model `ilmu-mini-v3.3`, `temperature: 0`, `response_format: {"type": "json_schema", ...}`.
- The docs say json_schema is supported and name one exception (`ilmu-glm-5.3`). They give no list per model. If `ilmu-mini-v3.3` refuses it, use `{"type": "json_object"}`.
- The system prompt must contain the word JSON. The API does not add it.
- A reply that is not finished in about 110 seconds is stopped with `503 request_timeout`.

Card shape:
```json
{
  "title": "Sambal tumis",
  "language": "ms",
  "ingredients": [
    { "item": "santan", "said_as": "santan agak-agak", "amount": null, "unit": null, "feel_word": "agak-agak" },
    { "item": "serai", "said_as": "dua batang serai", "amount": 2, "unit": "batang", "feel_word": null }
  ],
  "steps": [ { "n": 1, "text": "Tumis bahan kisar sampai naik minyak.", "feel_words": ["sampai naik minyak"] } ],
  "tips": ["Jangan kacau selalu."]
}
```
- `said_as` is copied from the transcript, word for word. `amount` is a number only if she said a number.
- Validate the reply with **Zod** (a library that checks JSON has the right shape). Strip a ```` ```json ```` fence first if there is one. If it fails, retry once, then show the transcript and let the card be typed.

### 6. Our own checks (plain code, no AI)
These small functions are what make the app trustworthy. Each is a pure function with unit tests.

1. **`findFeelWords(text)`** (slice 4): matches the word list (with spelling variants), longest match first, never inside a longer word. Returns each match with its place and its `kind`.
2. **`groundingCheck(card, transcript)`** (slice 3): for every ingredient, checks that `said_as` really appears in the transcript (lower-cased, punctuation removed). Anything not found is shown in yellow as "check this".
3. **`pickReferences(looks, cue, checkingId, isDemo)`** (slice 5): from this family's judged photos for this cue, newest first, at most 2 per verdict and 6 in total. Never the photo being checked. In a demo family, only rows with `demo_role = 'reference'`.
4. **`decideLook(references, aiReply)`** (slice 5): returns `show_ai` or `ask_mak`. It is `ask_mak` when there is no reference Mum judged **Dah**, when the AI answered `tak_pasti`, or when the reply did not pass Zod.
5. **`splitOnSilence(samples, sampleRate)`** (slice 7): returns `[{start, end}]` in seconds. See part 11.
6. **`handfulRatio(mak, anak)`** (slice 8): returns the nearest quarter. See part 12.

### 7. Database
```sql
families (id uuid pk, code text unique, name text, is_demo bool default false)
recipes  (id uuid pk, family_id fk, title text, asked_by text, ask_note text,
          status text default 'asked',      -- asked -> answered  ("cooked" is counted by hand for the proof)
          card jsonb, created_at)
clips    (id uuid pk, recipe_id fk, audio_path text, mime text, seconds int, transcript text, status text)

-- slice 5
looks    (id uuid pk, family_id fk, recipe_id fk,
          cue text,                         -- 'naik minyak', or 'step-3' when the step has no look-word
          photo_path text,
          taken_by text,                    -- 'mak' | 'anak'
          mak_verdict text null,            -- belum | dah | terlebih ; null = she has not judged it
          ai_verdict text null,             -- belum | dah | terlebih | tak_pasti
          ai_reason text null,
          demo_role text null,              -- set only by the seed script: 'reference' | 'sample'
          created_at)

-- slice 6
usage    (day date, family_id fk, ai_calls int, primary key (day, family_id))

-- slice 7
segments (id uuid pk, clip_id fk, idx int, audio_path text null,
          start_s numeric, end_s numeric, text text, unique (clip_id, idx))

-- slice 8
hands    (family_id fk, who text,           -- 'mak' | 'anak'
          length_mm numeric, width_mm numeric, primary key (family_id, who))
```
- `card` is stored as JSON so the shape can change without changing tables.
- A **reference** is any `looks` row where `mak_verdict` is not null. Her own pot photos are saved with the verdict she picked. A child's photo becomes a reference when she taps a verdict on it.
- **The demo book is different, because any visitor can choose "Saya Mak".** There, only rows the seed script marked `demo_role = 'reference'` are references. A visitor's photos and verdicts are saved and shown but never become references. Rows marked `'sample'` are the photos a judge can tap to try; they never appear in Mak's waiting list.
- The seed script must refuse to mark a sample for a cue that has no seeded **Dah** reference. Otherwise every sample would end in "Hantar pada Mak" with nobody to answer.
- If Mum said no to her pot photos being public, the demo book's references and samples are the team's own test photos, labelled "Gambar contoh pasukan".
- Each slice adds its tables in its own migration file.

### 8. Security and privacy
- **No login.** `code` is a long random string (at least 128 bits). Whoever has the link has the book, like an unlisted link.
- The browser never talks to the database. All reads and writes go through route handlers using Supabase's service-role key. Row Level Security is switched on with no public rules, so the public key can read nothing.
- Both buckets are private. Playback and photos use signed URLs that expire.
- `ILMU_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` live in Vercel environment variables. Never in the page, never in GitHub.
- The demo book is a `families` row with `is_demo = true`. Its AI calls are counted in `usage` and stop at a daily cap.

### 9. Routes
| Route | Slice | Does |
|---|---|---|
| `GET /` | 6 | front page: what the app is, and a button to the public demo book |
| `GET /f/[code]` | 1 | the recipe book page |
| `GET /f/[code]/r/[id]` | 1 | one request or recipe |
| `POST /api/recipes` | 1 | the child's Tanya Mak request |
| `POST /api/clips` | 1 | new clip row + signed upload URL |
| `POST /api/clips/[id]/transcribe` | 2 | speech to text, saves transcript |
| `POST /api/recipes/[id]/card` | 3 | transcript to card, runs the checks, saves, status → answered |
| `PATCH /api/recipes/[id]` | 2 | manual edits to the card or transcript |
| `POST /api/looks` | 5 | new photo row (cue, taken_by, optional mak_verdict) + signed upload URL |
| `POST /api/looks/[id]/check` | 5 | the AI verdict for a child's photo |
| `POST /api/looks/[id]/verdict` | 5 | Mum taps Belum, Dah or Terlebih |
| `GET /api/recipes/[id]/looks` | 5 | the recipe's photos and verdicts; the page asks every 5 seconds while a photo is waiting |
| `POST /api/clips/[id]/segments` | 7 | saves the cut list, returns one signed upload URL per sentence |
| `POST /api/segments/[id]/transcribe` | 7 | speech to text for one sentence |
| `POST /api/recipes/[id]/ask` | 7 | the child's question (short audio or text) → her sentence, or "none" |
| `POST /api/hands` | 8 | saves one hand's two measurements |

Every route checks the family code first.

### 10. Mata Mak (slice 5)
**Request.** `POST /chat/completions`, model `ilmu-v3.1`, `temperature: 0`, `response_format: {"type": "json_object"}`. Images go in the message as `{"type": "image_url", "image_url": {"url": "<signed https URL>"}}`. Limits from the docs: 20 images a request, 20 MB an image, `http://` is refused, formats PNG, JPEG, WebP, GIF. Signed URLs should last 5 minutes.

The docs do not say whether JSON mode works together with images. Gate B tests it. If it does not, drop `response_format` and parse the JSON out of the text (the fence-stripping from part 5).

Gate B sends photos as base64 data URLs, so the signed-URL path is first tried in slice 5. If ILMU cannot fetch a signed Supabase URL, the route downloads the photo and sends it as a `data:image/jpeg;base64,...` URL instead.

**Message layout** (text and images alternate, so each reference carries Mum's label):
```
system: You compare photos of a cooking pot for one family. The mother has judged the
        reference photos. Judge the last photo by HER standard, not a general one.
        Reply in JSON only: {"verdict": "belum" | "dah" | "terlebih" | "tak_pasti",
        "sebab": "<Bahasa Melayu, at most 20 words, only what is visible: colour, oil,
        texture, bubbles>"}. Never give minutes, grams or temperatures. If the photo is
        blurry, steamed over, or not a pot, answer tak_pasti.
user:   Dish: sambal tumis. Step: "Tumis bahan kisar sampai naik minyak."
        Reference 1. Mak says: BELUM   [image]
        Reference 2. Mak says: DAH     [image]
        Reference 3. Mak says: TERLEBIH [image]
        The child's pot now:           [image]
```

**After the reply.** Zod checks the shape. If the reason contains a digit, the reason is blanked and only the verdict is shown (rule 2). `decideLook` then picks:
- `show_ai`: show the verdict, the reason, and Mum's **Dah** photo beside the child's photo. Label: "Ikut mata Mak".
- `ask_mak`: show "Hantar pada Mak" with a WhatsApp button that opens the request link. If the AI did give a verdict, show it small and grey as "Tekaan AI, bukan mata Mak".
- A **Tanya Mak juga** button is always there.

**Mum's side.** The request page, opened as Mak, shows photos waiting for her at the top: the photo, the step, and three big buttons. Her tap saves `mak_verdict`. If it differs from the AI's, hers is shown and the AI's is kept for counting.

**The child's side** asks `GET /api/recipes/[id]/looks` every 5 seconds while a photo is waiting, and stops after 10 minutes.
`// shortcut: polling, upgrade to Supabase Realtime if more than a few families use it.`

**On screen, near the camera button:** "Pegang telefon 30 cm dari periuk. Elak wap." (steam fogs the lens and is hot).

**Cue.** A step that contains a look-word uses that word as the cue (`naik minyak`). Any other step may still be photographed; its cue is `step-<n>`.

### 11. Suara Mak (slice 7)
ILMU returns no timestamps (part 4), so the app cuts her audio itself, in the browser, right after a clip is recorded or picked. The whole-clip transcript from slice 2 stays as the source for the card; this is an extra pass.

**Cutting.**
1. `AudioContext.decodeAudioData` on the clip. Mix to mono and resample to 16 kHz with `OfflineAudioContext`.
2. `splitOnSilence`: loudness (RMS) in 20 ms frames. Let `p10` and `p90` be the 10th and 90th percentile of the frames (the room noise and her voice). A frame is silent when it is under `min(max(0.01, 3 × p10), 0.3 × p90)`. If `p90` is under 0.01 the whole clip is silence. Cut in the middle of every silence of 0.6 seconds or more. Join a piece shorter than 1.5 seconds to its neighbour. Force a cut at 15 seconds. These numbers are starting values; Gate C tunes them on her real clip.
3. Each piece is written as a 16-bit mono WAV (about 32 KB a second) and uploaded with its own signed URL. `POST /api/clips/[id]/segments` saves `idx`, `start_s`, `end_s`.
4. Each piece goes to speech-to-text (part 4, same `prompt` hint), at most 4 at a time, and its text is saved.

**If decoding fails** (some phones cannot decode some voice-note formats): cut nothing. Split the slice-2 transcript at `.`, `?` and `!` into rows with no audio. To answer, play the whole clip from an estimated spot.
`// shortcut: start time is estimated from the sentence's place in the text, upgrade when ILMU returns timestamps.`

**Asking.** The child holds **Tanya** and speaks (stop at 10 seconds), or types. `POST /api/recipes/[id]/ask`:
1. Speech to text. The question audio is not stored.
2. `ilmu-mini-v3.3`, `temperature: 0`, JSON mode:
```
system: Below are numbered sentences a mother said while explaining a recipe.
        Pick the ONE sentence that answers her child's question. Reply in JSON only:
        {"idx": <number> | null}. Answer null if no sentence answers it.
        Never answer the question yourself.
user:   0: Mula-mula panaskan minyak.
        1: Lepas tu tumis bahan kisar sampai naik minyak.
        ...
        Question: lepas ni masuk apa?
```
3. Plain code checks `idx` is a real row. The reply to the browser is that sentence's text and a signed URL to its audio, or `none`.
4. The page plays her audio and shows her words. On `none`: "Mak tak sebut pasal ni." and a **Tanya Mak** WhatsApp button with the question filled in.

**Why not embeddings.** ILMU has them (`ilmu-embedding-v1`, 4,096 numbers a text, RM0.40 per million tokens). But a recipe is 20 to 40 sentences, the chat model can read all of them at once, and unlike a similarity score it can say "none". Embeddings become worth it for searching across all of Mum's recipes. Not in this build.

### 12. Tangan Mak (slice 8)
- **Library:** `@mediapipe/tasks-vision`, `HandLandmarker`, `runningMode: "VIDEO"`, one hand. It returns 21 points per hand; `x` and `y` are fractions of the image width and height. It runs in the browser. Take the wasm and model file addresses from Google's "Hand landmarks detection guide for Web".
- **Screen:** the back camera fills the screen. The 21 points and the lines between them are drawn live over the hand. "Letak tangan atas kertas A4, jari rapat. Pegang telefon betul-betul di atas."
- **Scale.** MediaPipe gives no millimetres and does not see the paper. So: tap **Tangkap** to freeze the frame, then tap the two corners of one **short edge** of the A4 sheet. That edge is 210 mm, which gives millimetres per pixel.
  `// shortcut: two taps and a flat phone, upgrade to finding the sheet's four corners if results jump around.`
- **Measurements, in millimetres:**
  - hand length = the path wrist (0) → middle knuckle (9) → 10 → 11 → middle fingertip (12);
  - palm width = index knuckle (5) → little-finger knuckle (17).
- Only these two numbers are sent to `POST /api/hands`. The picture is never uploaded.
- **Conversion.** No study gives a formula from hand size to handful size (source 6 did not measure hands). We assume what a cupped hand holds grows with length × length × width:
  `ratio = (mak.length² × mak.width) / (anak.length² × anak.width)`, rounded to the nearest quarter and kept between ¼ and 2.
  Example: a child's hand 1.3 times Mum's in every direction gives 1 ÷ 2.2 ≈ ½. So "segenggam Mak ≈ ½ genggam kau", not ¾.
- Shown beside every `hand` word on the card, always with "(anggaran)". If either hand is missing, show "segenggam Mak" and a link to measure.

## Gates (run before building on a guess)
| Gate | When | Test | If it fails |
|---|---|---|---|
| **A. Her voice** | Before slice 2 | One real voice note from Mum, recorded alone on her phone, goes through ILMU speech-to-text. Read it against the audio. This also shows whether the key has credit. | Words slightly wrong: fix by editing. Unreadable, or she speaks another language: find another pair by Sunday night. |
| **B. Her eyes** | Before slice 5 | 9 photos of one pot in one cook: 3 belum, 3 dah, 3 terlebih, two of them near the turning point. Keep 3 as references (one per stage), test the other 6. Run twice: with the references, and with none. For this test only, frames from a cooking video are fine. | **Pass = 5 of 6 right with references, and better than without.** Fail: build slice 5 without the AI verdict (photo → Mum's tap → her photo shown beside yours next time). Claim "Mum checks your pot from her phone", not "AI". Same score with and without references: keep the AI but do not claim it learns her standard. |
| **C. Her voice, cut** | Before slice 7 | Cut one real clip of hers. Listen to five pieces: do they start and end at her pauses? Does each still become correct text? | Tune the 0.6 s and the threshold once. Still bad: use the fallback in part 11 for everything. |

## Cost (from ILMU's pricing page, 5 Dec; our own arithmetic)
| Action | Working | About |
|---|---|---|
| Speech, a 2-minute clip | 120 s × RM0.0002 | RM0.024 |
| Card on `ilmu-mini-v3.3` | 2,000 tokens in × RM0.20 + 800 out × RM1.20, per million | RM0.0014 |
| One Mata Mak check on `ilmu-v3.1` | 4 photos ≈ 4,000 tokens (about 1 token per 28 × 28 pixels) + 300 text in × RM4.00, 100 out × RM16.00, per million | RM0.019 |
| Cutting a clip for Suara Mak | the same 120 s transcribed again | RM0.024 |
| One Suara Mak question | 5 s of speech + 1,500 tokens in, 50 out on mini | RM0.0014 |

One recipe with five pot checks and five questions is about **RM0.15**. 200 of them is about RM30.
Not tested: whether the sponsored hackathon credit pays for these API calls. Credit is shared across the account, so coding in ILMUcode and the live app may draw from the same balance.

## Days
| When | Build | The pair (does not wait for the build) |
|---|---|---|
| **Sat 5 Dec, tonight** | **First: check the team is registered** (registration closed 25 Nov; if we are not in, nothing else matters). Create the repo. Install ILMUcode. Commit this pack. | Name the pair. Send the consent messages. Ask Mum for one voice note of the dish on WhatsApp, and ask whether she will cook it on Sunday or Monday and snap her pot. |
| **Sun 6 Dec, by noon** | (ATOX: its own submission is also at noon) | **Both said yes, or pick another pair now.** Owner: the teammate who looks after the pair, not the builder. |
| **Sun 6 Dec, 6pm–midnight** | Slice 1, put it online, Gate A, slice 2. Gate B photos and script. | Mum's voice note has arrived. |
| **Mon 7 Dec, 8am–11am** | Slices 3 and 4. | 11am: send the pair the link. Child asks, Mum answers in the app (or her voice note is uploaded). |
| **Mon 7 Dec, 11am–3pm** | Slice 5 (Mata Mak). | If Mum cooks today, she snaps her pot. |
| **Mon 7 Dec, 3pm–5pm** | Slice 6 (demo book). **At 3pm, whatever slice 5 looks like, start slice 6.** | |
| **Mon 7 Dec, 6pm–8pm** | Fixes only. | **The child cooks dinner from the card** and snaps the pot. **Mum must be at her phone for these two hours**: without a Dah photo of hers, every check waits for her tap. Agree the time with both of them on Sunday. Collect proof as it happens. |
| **Mon 7 Dec, 8pm–10pm** | Slice 7 only if slices 1 to 6 pass their checks. Otherwise fixes. | One sentence from each of them. |
| **Mon 7 Dec, 10pm–midnight** | "Before submitting" prompt. README. Record the video. **Last commit before 11:59pm.** | |
| **Tue 8 Dec** | No new code. Submit by 10am. Deadline 11:59am. | |

The live link must stay up until 14 Dec, and until Finals Day in January if we reach the Top 10. Slices we did not finish are the plan for Finals Day.

## Proof that they used it
- The request, her answer and the card, with dates, as screenshots of the real book.
- A screen recording of her answering a request by herself.
- A photo of the dish the asker cooked from the card.
- Mata Mak: a screenshot of the child's pot beside hers with the verdict, and one of her tapping a verdict.
- One sentence from each of them.
- A teammate asking or cooking does not count as proof.

## Numbers to record during the week
Judges like a number we measured ourselves. From the real recipes, count:
- requests asked, answered and cooked (cooked is counted by hand);
- feel-words heard correctly, out of feel-words she said;
- ingredients on the card that needed no edit;
- seconds from "stop" to card;
- **pot checks where the AI and Mum agreed, out of pot checks she judged** (slice 5);
- questions answered by her own sentence, out of questions asked (slice 7).

## Demo video (2 minutes at most). Cut any scene whose slice is not live.
1. 0:00 The problem: the child at a stove far from home, on the phone. "Mak, dah ke belum?" "Mak tak nampak."
2. 0:12 Child taps Tanya Mak. Mum's phone gets the link. She taps Rakam and talks.
3. 0:30 The card appears. Her words are highlighted. Tap "sampai naik minyak".
4. 0:42 **Mata Mak.** The child snaps the pot. Two pots side by side, hers and theirs. "Belum. Minyak belum pecah." Later: "Dah. Sama macam Mak punya."
5. 1:05 A new step with no reference yet: the photo goes to Mum, she taps **Dah**, the child's screen changes.
6. 1:20 **Suara Mak** (if live). Child asks "lepas ni masuk apa?". Her own voice answers.
7. 1:35 **Tangan Mak** (if live). Dots on a hand. "Segenggam Mak ≈ ½ genggam kau."
8. 1:45 The cooked dish. One line: who it is for, and the numbers from this week.

## What we say about it
| Live on the Work Link | The pitch |
|---|---|
| Slices 1–4, 6 | "Mum's recipe, in Mum's words. Agak-Agak keeps her agak-agak instead of guessing it." |
| + slice 5 | "Agak-agak lives in Mum's eyes. Agak-Agak brings her eyes to her child's stove." |
| + slice 7 | "…her eyes and her voice…" |
| + slice 8 | "Agak-agak lives in Mum's eyes, hands and voice. Agak-Agak captures all three, and brings them to her child's stove." |

- True at every level: it understands Malaysian mixed speech (using ILMU), keeps her words, and never invents an amount.
- Mata Mak is "checked against Mum's own photos and verdicts". Only say "learns her standard" if Gate B showed references help.
- Tangan Mak is "an estimate from hand size". Never "accurate" or "exact".
- Do not say "first". Abroad, Motherly Recipes and Flamy turn spoken recipes into text, and UnBurnt and Remy (hackathon projects) point a camera at a pan. What we did not find elsewhere: judging the pot by one family's own standard. (One search each on 3 Dec, not rechecked.)

## Still open
- Who the asker and the Mum are, and which language she cooks in.
- Whether the asker can cook where they live (many hostels do not allow it).
- Who is on the team, who builds, and whether the team is registered.
- Gate A, B and C. None has been run.
- Whether JSON mode works with images, and whether `ilmu-mini-v3.3` accepts json_schema.
- Whether the sponsored credit pays for API calls.
- Vercel's longest function time on our plan.
- Whether an iPhone can decode a WhatsApp voice note for cutting (part 11 has the fallback).

## Sources (all opened 5 Dec 2026)
1. Ministry of Higher Education Malaysia, *Statistik Pendidikan Tinggi 2025*, Bab 1 Makro: https://mohe.gov.my/en/download/statistics/2025-1-1/1851-bab-1-makro-2025-pdf/file
2. Department of Statistics Malaysia, *Current Population Estimates 2026*: https://www.dosm.gov.my/portal-main/release-content/current-population-estimates-2026
3. Nor, Sharif, Zahari, Salleh, Isha, Muhammad (2012). The Transmission Modes of Malay Traditional Food Knowledge within Generations. *Procedia – Social and Behavioral Sciences* 50, 79–88. https://doi.org/10.1016/j.sbspro.2012.08.017 (abstract only)
4. Md. Sharif, Abdul Rahman, Zahari, Abdullah (2018). Malay Traditional Food Knowledge Transfer. *Asian Journal of Quality of Life* 3(10), 79–88. https://doi.org/10.21834/ajqol.v3i10.103
5. Md. Sharif, Zahari, Md Nor, Muhammad (2018). Can Traditional Food Knowledge Be Transferred? *Asian Journal of Behavioural Studies* 3(11), 15–25. http://dx.doi.org/10.21834/ajbes.v3i11.97
6. Brown, Gray, Chua, Ware, Chisholm, Tey (2021). Is a Handful an Effective Way to Guide Nut Recommendations? *International Journal of Environmental Research and Public Health*. https://pmc.ncbi.nlm.nih.gov/articles/PMC8345392/ (abstract only)
7. UNESCO, Breakfast culture in Malaysia: dining experience in a multi-ethnic society (inscribed 2024, 19.COM): https://ich.unesco.org/en/RL/breakfast-culture-in-malaysia-dining-experience-in-a-multi-ethnic-society-02113
8. ILMU API docs (models, pricing, vision, speech-to-text, structured outputs, embeddings, rate limits): https://docs.ilmu.ai/docs
9. Google, MediaPipe Hand Landmarker: https://developers.google.com/edge/mediapipe/solutions/vision/hand_landmarker
10. ILMUcode: Jom Bina Terms and Conditions (sections 8, 9, 10, 16).
