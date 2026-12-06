# Prompts for ILMUcode

Paste one prompt at a time, in order. One builder at a time.
`agak-agak.md` must be in the repo root, because every prompt tells ILMUcode to read it.
If ILMUcode cannot read the file, paste the sections the prompt names into the chat.
Never paste a key into the chat. Type keys into `.env.local` yourself.

Progress (tick when the checks pass):
- [x] Slice 1: ask, share, record, play
- [ ] Slice 2: voice to text
- [ ] Slice 3: recipe card
- [ ] Slice 4: feel-words
- [ ] Gate B: can the AI tell belum, dah and terlebih? (run before Slice 5)
- [ ] Slice 5: Mata Mak
- [ ] Slice 6: demo book, sample photos and daily cap
- [ ] Slice 7: Suara Mak
- [ ] Slice 8: Tangan Mak

**Monday 3pm rule:** whatever state Slice 5 is in, start Slice 6. Without it judges cannot open the app.
Slices 7 and 8 are bonus. Start one only when every slice before it passes its checks.

---

## Prompt 0: start of every new session

```
Read agak-agak.md in the repo root. It is the full spec.
Run `git log --oneline` and look at the code.
Do not write any code yet.
Tell me: which slices (1 to 8, under "Slices") are finished, which one is next,
and anything in the code that does not match the spec.
Note: Slice 6 may be built before Slice 5 is finished. Slices 7 and 8 may be skipped.
```

---

## Prompt 1: ask, share, record, play

```
Read agak-agak.md in the repo root. It is the full spec.
Read closely: "How it works" steps 1 and 2, and "Technical design" parts 1, 2, 3, 7, 8 and 9.

Build only Slice 1:
- The family page GET /f/[code] and the request page GET /f/[code]/r/[id].
- On first open, ask "Saya Mak" or "Saya anak" and a nickname. Keep it in localStorage.
- A "Tanya Mak" form that calls POST /api/recipes and saves a request with status 'asked'.
- A WhatsApp share button that opens https://wa.me/?text=... with the request link.
- On the request page: record a clip with MediaRecorder (stop at 120 seconds, show a timer)
  or pick an audio file. POST /api/clips makes the clip row and returns a signed upload URL.
  The browser uploads straight to the private "clips" bucket.
- The saved clip can be played back through a signed URL that expires.

Stack: Next.js (App Router, TypeScript) and Supabase, as in the spec.
The repo already holds some docs. Keep them. If the Next.js setup refuses a folder that
is not empty, set it up in a temporary folder and move the files in.
Tables: only families, recipes and clips. Put the SQL in a migration file in the repo.
Add a small seed script that creates one family with a long random code (at least 128 bits).

Security, from part 8: the browser never talks to the database. Route handlers use the
service-role key. Row Level Security is on with no public rules. Every route checks the family code.

Keys: before the first commit, create .gitignore with .env.local in it, and a .env.example
that lists the variable names with no values. Run `git status` before the first commit and
confirm .env.local is not listed. Never print a key.

Do not build yet: any AI call, recipe cards, feel-words, pot photos (the looks table),
the usage table, the demo book, login.

Work in small steps. Commit after each step with a clear message.
When Slice 1 runs, stop and tell me:
1. what you built,
2. exactly what I must do by hand in Supabase (run the migration, create the private
   "clips" bucket) and in Vercel (which variables to add), step by step,
3. how to put it on Vercel so I can test on a phone (recording needs https),
4. anything you could not do.
```

**Check it yourself**
- [ ] `.env.local` is not on GitHub.
- [ ] On the Vercel link, on a phone: choose "Saya anak", tap Tanya Mak, type a dish, and the WhatsApp button opens WhatsApp with a link.
- [ ] On a second phone: open that link, choose "Saya Mak", record 20 seconds, and play it back.
- [ ] Try both an Android phone and an iPhone if the team has them.
- [ ] Upload an old voice note instead of recording.
- [ ] Change one letter of the code in the link: the page must show nothing.

---

## Prompt 2: voice to text

Do **Gate A** first (`agak-agak.md`, "Gates"): one real voice note from her.

```
Read agak-agak.md, "Technical design" parts 4 and 9. Run `git log --oneline` to see what exists.

First, check the live docs before coding:
- docs.ilmu.ai: is the speech-to-text request in part 4 still correct (URL, field names,
  model ilmu-asr-v4.2, error codes)?
- Vercel docs: what is the longest a function may run on our plan?
Tell me anything that differs from the spec.

Build only Slice 2:
- POST /api/clips/[id]/transcribe: download the clip from storage, send it to ILMU
  speech-to-text, save the text in clips.transcript and update clips.status.
- The file name sent to ILMU must end in .webm or .m4a, matching the clip.
- Send the `prompt` hint: the dish title from the request, the words in "Starter word list",
  and common ingredients (santan, serai, belacan, asam keping).
- Let me choose the language hint per request (ms, en, zh or none) so we can compare.
- Set the route's maxDuration to what our Vercel plan allows. ILMU may take up to 120 seconds;
  give the request to ILMU a timeout of 180 seconds or the longest our plan allows.
- Handle 402, 429 (wait for Retry-After), 413 and timeouts. On failure the clip stays
  "audio only" with a Try again button.
- Show the transcript under the clip. It can be edited and saved through PATCH /api/recipes/[id].

ILMU_API_KEY is read on the server only. Add its name to .env.example.
Add a test for the error handling that uses a faked ILMU reply. No real call in tests.

Do not build yet: recipe cards, feel-words, pot photos, cutting clips into sentences,
the usage table, the demo book.

Commit in small steps. Stop and tell me what you built, how to test it, and the exact
error text if ILMU refused the key or the credit.
```

**Check it yourself**
- [ ] Her real voice note becomes text. Read it against the audio: are the dish words and feel-words right?
- [ ] Try the hint as `ms`, then as none. Write down which is better.
- [ ] Edit one wrong word, reload, and it stays fixed.
- [ ] Write down how many seconds a 1-minute clip takes.
- [ ] If you saw error 402, tell the team: the credit does not cover API calls.

---

## Prompt 3: recipe card

```
Read agak-agak.md: "What the AI does, and what it does not", "Rules the AI must follow",
"Language rule", and "Technical design" parts 5, 6 and 9. Run `git log --oneline` to see what exists.

First, check docs.ilmu.ai: is the chat request in part 5 still correct? Then try one small
request to ilmu-mini-v3.3 with response_format json_schema. If it is refused, use
{"type": "json_object"} and tell me. The system prompt must contain the word JSON.

Build only Slice 3:
- POST /api/recipes/[id]/card: join the transcripts of the recipe's clips, send them to
  ilmu-mini-v3.3 with temperature 0 and the card shape in part 5, save the card,
  and set status to 'answered'.
- System prompt rules: reorganise only. Never add an ingredient, step or amount she did
  not say. Keep her feel-words unchanged. `said_as` is copied word for word.
  `amount` is a number only if she said a number.
- Validate the reply with Zod. Strip a json code fence first. If it fails, retry once,
  then show the transcript and let the card be typed by hand.
- Write groundingCheck(card, transcript) as a pure function with unit tests. Any ingredient
  whose `said_as` is not in the transcript is shown in yellow as "check this".
- The card page shows title, ingredients, steps and tips. An amount she did not say shows
  as "agak-agak". Never show an invented number.
- Every part of the card can be edited and saved through PATCH /api/recipes/[id].
- The card is written in English or Bahasa Melayu. If she spoke Mandarin, keep her
  Mandarin words beside it.

Do not build yet: feel-word highlighting, pot photos, the usage table, the demo book.

Commit in small steps. Stop and tell me what you built and how to test it.
```

**Check it yourself**
- [ ] Her real transcript becomes a card. Compare line by line with what she said.
- [ ] Nothing on the card was added by the AI. No number appears that she did not say.
- [ ] Add a fake ingredient by editing the card data: it turns yellow.
- [ ] Edit an ingredient, reload, and it stays.
- [ ] Count: how many ingredients needed no edit? Write it down.

---

## Prompt 4: feel-words

```
Read agak-agak.md: "Starter word list" and "Technical design" part 6.
Run `git log --oneline` to see what exists.

Build only Slice 4. No AI in this slice.
- Put the word list in one data file: each feel-word, its spelling variants, its plain meaning
  and its kind (look, hand, amount, smell, heat), as in the spec's table.
- Write findFeelWords(text) as a pure function: longest match first, variants included,
  and no match inside a longer word. Return where each one is, with its kind. Add unit tests,
  including Malay and Mandarin examples.
- Highlight feel-words in the transcript and on the card (ingredients and steps).
- Tapping a highlighted word shows its plain meaning from our list.

Do not build yet: pot photos or the camera button, the usage table, the demo book.

Commit in small steps. Stop and tell me what you built and how to test it.
```

**Check it yourself**
- [ ] Her feel-words are highlighted on the real card.
- [ ] Tap "sampai naik minyak": the meaning shows, and it is easy to tap on a phone.
- [ ] Count: feel-words highlighted out of feel-words she said. Write it down.
- [ ] Read the word list to her once and fix what she disagrees with.

---

## Gate B: can the AI tell belum, dah and terlebih?

Run this before Prompt 5. You need 9 photos of one pot in one cook: 3 belum, 3 dah, 3 terlebih, two of them near the turning point. For this test only, frames from a cooking video are fine. Put them in a folder on your laptop named `gate-b/` with names like `belum-1.jpg`, `dah-2.jpg`. Do not commit the photos.

```
Read agak-agak.md: "Gates" (Gate B) and "Technical design" part 10.

Write one small script, scripts/vision-gate.mjs. No app code.
- It reads the photos in the folder gate-b/ (the stage is the first word of the file name).
  Add gate-b/ to .gitignore.
- References: the files ending in -1 (one per stage). Test photos: the other six.
- For each test photo, call ILMU chat completions exactly as in part 10 (model ilmu-v3.1,
  temperature 0, the system prompt from part 10, images as base64 data URLs), two ways:
  (a) with the three labelled references, (b) with no references.
- First try response_format {"type": "json_object"}. If ILMU refuses it together with
  images, leave it out, parse the JSON from the text, and tell me.
- Print a table: file, true stage, answer with references, answer without, and the reason.
  Then two scores out of 6. Then run the same thing once more with ilmu-mini-v3.3.
- ILMU_API_KEY comes from .env.local. Never print it.

Commit the script. Run it and show me the table.
```

**Read the result**
- [ ] 5 of 6 or better with references, and better than without: build Prompt 5 as written.
- [ ] Good score but the same with and without references: build Prompt 5, but we do not say it "learns her standard".
- [ ] Worse than 5 of 6: in Prompt 5, add the line "Do not build the AI verdict. Every photo goes to Mak." We then say "Mum checks your pot from her phone".
- [ ] Write the two scores down for our own decision. Do not publish them: six photos is a go or no-go test, not a result. The number we publish is how often the AI and Mum agreed on the pair's real photos.

---

## Prompt 5: Mata Mak

```
Read agak-agak.md: "How it works" steps 4 and 5, "Rules the AI must follow", and
"Technical design" parts 3, 6, 7, 9 and 10. Run `git log --oneline` to see what exists.

Build only Slice 5:
- Add the looks table in a new migration file (part 7).
- On the card, every step gets a small camera button. A step that contains a look-word
  (kind "look" from findFeelWords) shows it large, with the text "Dah macam Mak punya?".
  The cue is the look-word, or "step-<n>" when the step has none.
- As Mak: the camera button asks Belum, Dah or Terlebih first, then takes or picks a photo
  (no capture attribute, so she can choose from her gallery). It is saved with her verdict.
- As anak: the camera opens at once (capture="environment"). Show the hint
  "Pegang telefon 30 cm dari periuk. Elak wap."
- Shrink every photo in the browser to 1024 px on the long side, JPEG quality 0.8, then
  upload it straight to the private "photos" bucket with a signed upload URL (POST /api/looks).
- POST /api/looks/[id]/check: build the request in part 10 with pickReferences, call
  ilmu-v3.1, validate the reply with Zod, then decideLook. Save ai_verdict and ai_reason.
- If ILMU cannot fetch the signed URL, download the photo in the route and send it as a
  base64 data URL instead. Tell me which one you ended up using.
- Write pickReferences(looks, cue, checkingId, isDemo) and decideLook(references, aiReply)
  as pure functions with unit tests. pickReferences never returns the photo being checked.
  In a demo family it returns only rows with demo_role = 'reference'. decideLook returns ask_mak when there is no reference Mak judged "dah",
  when the AI said tak_pasti, or when the reply failed Zod.
- Result on the child's screen:
  show_ai: the verdict, the reason, and Mak's "dah" photo beside the child's photo,
  labelled "Ikut mata Mak".
  ask_mak: "Hantar pada Mak" with a WhatsApp button that opens the request link. If the AI
  gave a verdict, show it small and grey as "Tekaan AI, bukan mata Mak".
  Always show a "Tanya Mak juga" button.
- As Mak, the request page shows photos waiting for her at the top: the photo, the step,
  and three big buttons. POST /api/looks/[id]/verdict saves her verdict. Her verdict is
  the one shown from then on.
- The child's page calls GET /api/recipes/[id]/looks every 5 seconds while a photo is
  waiting, and stops after 10 minutes.
- The AI's reason must never contain minutes, grams or temperatures. If a reason contains
  a digit, blank it and show the verdict alone. Add a unit test for that.

Do not build yet: the usage table, the demo book, cutting clips, hand tracking.

Commit in small steps. Stop and tell me what you built, how to test it, and exactly what
I must do by hand in Supabase (run the migration, create the private "photos" bucket).
```

**Check it yourself** (two phones, on the Vercel link)
- [ ] As Mak: pick Dah, choose a pot photo from the gallery. It shows on the step.
- [ ] As anak, on that step: snap a photo. A verdict and a reason appear, with her photo beside yours.
- [ ] As anak, on a step with no photo of hers: it says "Hantar pada Mak". WhatsApp opens.
- [ ] As Mak: the waiting photo is at the top. Tap Dah. Within 10 seconds the child's screen changes.
- [ ] Snap the same step again as anak: now there is a verdict "Ikut mata Mak", using the photo she just judged.
- [ ] Photograph something that is not a pot: it does not say Dah.
- [ ] No reason on screen has a number in it.

---

## Prompt 6: demo book, sample photos and daily cap

```
Read agak-agak.md: "Privacy and consent" and "Technical design" parts 7, 8, 9 and 10.
Run `git log --oneline` to see what exists.

Build only Slice 6:
- Add the usage table in a new migration file.
- Count every AI call (transcribe, card, and the look check if it exists) per family per day.
- A demo family is a families row with is_demo = true. Its AI calls stop at a daily cap.
  Keep the cap as one constant, starting at 40 a day. When it is reached, show a kind
  message. Audio and photos are still saved.
- A seed script that creates the demo family and copies chosen recipes into it by id.
  Only the recipes we name are copied. Let me choose per recipe whether her audio is copied,
  and whether her pot photos are copied. Copy looks only if that table exists.
- Sample photos, so a judge with no pot can try Mata Mak (only if the looks table exists).
  Read "The demo book is different" in part 7. The seed script sets demo_role on copied
  photos: 'reference' (Mak's judged photos) or 'sample' (photos a judge may tap).
  It must refuse a sample for a cue that has no 'reference' row judged "dah".
  In the demo book, a step with samples shows "Tiada periuk? Cuba gambar contoh" and the
  sample photos. Tapping one runs the same check as a real photo.
- In the demo book a visitor's photos and verdicts are saved and shown, but never used as
  references, and samples never appear in Mak's waiting list. Add a unit test.
- Let me pass a label for the demo photos ("Gambar contoh pasukan") for when they are the
  team's own test photos and not Mak's.
- The front page GET / : three lines on what the app is, and a button "Open the demo book".
  It must never show or link to a private family.

If Slice 5 is not finished, build everything here except the sample photos, and say so.

Commit in small steps. Stop and tell me what you built, how to test it, and what I must
do by hand in Supabase.
```

**Check it yourself**
- [ ] Open the Work Link in a private window with no history: the front page and the demo book work.
- [ ] Only recipes she agreed to share are in the demo book. Her voice and her pot photos are there only if she agreed to each.
- [ ] Ask and record a test recipe in the demo book, the way a judge would.
- [ ] Tap a sample photo: a verdict appears, with a reference photo beside it. It does not say "Hantar pada Mak".
- [ ] In the demo book, choose "Saya Mak", judge a photo wrongly, then tap a sample again: the answer has not changed.
- [ ] Set the cap to 2 for a moment and check the message. Set it back.
- [ ] The private family link appears nowhere on the public pages.

---

## Prompt 7: Suara Mak (bonus)

Start only when Slices 1 to 6 pass their checks.

```
Read agak-agak.md: "How it works" step 6, "Rules the AI must follow", and
"Technical design" parts 4, 6, 7, 9 and 11. Run `git log --oneline` to see what exists.

Build only Slice 7, in two steps. Stop after step A and show me.

Step A: cut her clips into sentences.
- Add the segments table in a new migration file.
- Write splitOnSilence(samples, sampleRate) as a pure function, exactly as part 11 says
  (20 ms frames; silent = under min(max(0.01, 3 × p10), 0.3 × p90); all silence when p90
  is under 0.01; cut in the middle of silences of 0.6 s or more; join pieces under 1.5 s;
  force a cut at 15 s). Keep the numbers as named constants. Unit tests with made-up
  samples: two tones with a 1-second gap give two pieces; a 40-second tone gives three;
  silence only gives none; two tones over steady quiet noise still give two pieces.
- In the browser, after a clip is recorded or picked: decodeAudioData, mix to mono,
  resample to 16 kHz, splitOnSilence, write each piece as a 16-bit mono WAV, upload each
  with a signed URL (POST /api/clips/[id]/segments), then POST /api/segments/[id]/transcribe
  for each, at most 4 at a time, with the same prompt hint as Slice 2.
- Clips that already exist get a button "Sediakan Suara Mak" that does the same.
- If decoding fails, use the fallback in part 11: rows from the transcript split at . ? !
  with no audio. Keep the shortcut comment from the spec.
- Under each clip, show her sentences as a list. Tapping one plays that piece.
- Demo book: count these calls toward the cap.

Step B: ask by voice.
- A large "Tanya" button on the card: hold to record (stop at 10 seconds), or type.
- POST /api/recipes/[id]/ask: speech to text for the question (do not store the audio),
  then ilmu-mini-v3.3 with the prompt in part 11, which returns {"idx": number | null}.
  Check in plain code that idx is a real sentence of this recipe.
- Play her piece and show her words. For a row with no audio, play the whole clip from the
  estimated spot. On null: "Mak tak sebut pasal ni." and a WhatsApp button with the question.
- The model must never answer the question itself. Add a test with a faked reply that has
  an idx out of range: the result is "none".

Do not build: embeddings, any AI voice, hand tracking.

Commit in small steps. Stop and tell me what you built and how to test it.
```

**Check it yourself** (this is Gate C)
- [ ] Her real clip is cut. Listen to five pieces: each starts and ends at a pause.
- [ ] Each of those five has the right text.
- [ ] Ask "lepas ni masuk apa?" by voice: her voice answers with the right sentence.
- [ ] Ask something she never said ("boleh guna air fryer?"): "Mak tak sebut pasal ni."
- [ ] Try it on an iPhone and an Android phone. Upload an old voice note: it still answers (whole clip is fine).
- [ ] Count: right answers out of 10 real questions. Write it down.

---

## Prompt 8: Tangan Mak (bonus)

Start only when everything above passes. Read the hand-data line under "Privacy and consent" first.

```
Read agak-agak.md: "How it works" step 7, "Privacy and consent", and "Technical design"
parts 6, 7, 9 and 12. Run `git log --oneline` to see what exists.

First open Google's "Hand landmarks detection guide for Web" and tell me the current
package version, wasm address and model file address. Use those, not ones from memory.

Build only Slice 8:
- Add the hands table in a new migration file.
- A page "Tangan Mak" reached from the family page: the back camera fills the screen and
  MediaPipe HandLandmarker (VIDEO mode, one hand) draws the 21 points and the lines between
  them live. Load the library only on this page.
- "Tangkap" freezes the frame. The user then taps the two corners of one short edge of the
  A4 sheet (210 mm). Show the two taps and let them redo.
- Write measureHand(landmarks, imageSize, tapA, tapB) as a pure function: hand length is
  the path 0 → 9 → 10 → 11 → 12, palm width is 5 → 17, both in millimetres. Unit tests with
  made-up points.
- Send only length_mm and width_mm to POST /api/hands, with who = mak or anak. The picture
  is never uploaded. Add a test or a comment that proves no image is sent.
- Write handfulRatio(mak, anak) as a pure function: (mak.length² × mak.width) /
  (anak.length² × anak.width), rounded to the nearest quarter, kept between ¼ and 2.
  Unit test: a hand 1.3 times bigger in every direction gives ½.
- On every card, beside a word of kind "hand": "lebih kurang ½ genggam kau (anggaran)".
  If a hand is missing: "segenggam Mak" and a link to measure. Keep the shortcut comment.

Commit in small steps. Stop and tell me what you built and how to test it.
```

**Check it yourself**
- [ ] Dots follow a hand live on a mid-range Android phone and on an iPhone.
- [ ] Measure the same hand three times: the lengths are within about 1 cm of each other, and close to a ruler.
- [ ] Measure Mak's and the child's hands. A card with "segenggam" shows the estimate with "(anggaran)".
- [ ] In the browser's network tab, no image leaves the phone on this page.

---

## Fix: when something does not work

```
This does not work:
- What I did: <steps>
- What I expected: <one line>
- What happened: <one line, with the exact error text>
- Phone and browser: <for example iPhone, Safari>

Find the cause first and explain it in two lines. Then fix only that.
Do not rewrite other parts. Run the tests, commit, and tell me how to check it.
```

## Before submitting

```
Read agak-agak.md and look through the whole repo. Do not add features.
0. Open the Work Link and list which of these are live: Mata Mak, Suara Mak, Tangan Mak.
   The README may only describe the ones that are live ("What we say about it" in the spec).
1. Search the repo and the git history for anything that looks like a key or a secret.
2. Run the tests and a production build. Fix what fails.
3. List every environment variable the app needs.
4. Write a README: what the app is, how to run it, the stack, and a link to TOOLS.md.
Tell me what you found and what you changed.
```
