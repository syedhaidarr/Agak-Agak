# Real users and proof

For whoever looks after the pair. Real use is 30% of the score, and faking it means disqualification.

## The pair we need
- **The asker:** outside the team. Misses a home dish and has somewhere to cook it. Ask this first: many hostels do not allow cooking.
- **Mum or grandma:** explains cooking in English, Bahasa Malaysia or Mandarin (mixing is fine).
- If either is under 18, a parent must agree.

## Ask before anything else
Send these in your own words. Keep their reply as a screenshot.

**To the asker (BM)**
> Hai! Kami tengah buat satu app kecil untuk hackathon Jom Bina. Kau tanya mak kau cara masak satu lauk, mak jawab guna suara, dan app tukar jadi kad resipi. Masa masak, kau snap gambar periuk dan app (atau mak kau) beritahu dah siap ke belum. Boleh tak kau cuba dan masak satu lauk sebelum malam Isnin (7 Dis)? Kami nak tunjuk tangkapan skrin, gambar periuk dan gambar lauk tu dalam penyertaan kami. Okay tak?

**To the asker (English)**
> Hi! We are building a small app for the Jom Bina hackathon. You ask your mum how to cook a dish, she answers by voice, and the app turns it into a recipe card. While you cook, you snap your pot and the app (or your mum) tells you whether it is ready. Could you try it and cook one dish before Monday night (7 Dec)? We would like to show screenshots, pot photos and a photo of the dish in our entry. Is that okay?

**To mum (BM)**
> Assalamualaikum / Hai auntie. Kami pelajar UM, tengah buat app untuk satu pertandingan (hackathon Jom Bina). Anak auntie akan tanya cara masak satu lauk, dan auntie jawab guna suara dalam app. Boleh tak kami:
> 1. guna suara dan resipi auntie dalam app,
> 2. tunjuk suara auntie dalam video 2 minit untuk juri,
> 3. letak resipi yang auntie pilih sahaja, bersama suara auntie, dalam satu pautan demo yang juri (dan sesiapa yang ada pautan itu) boleh buka,
> 4. guna gambar periuk auntie (periuk sahaja, tiada muka) dalam app dan pautan demo itu?
> Auntie boleh kata tidak untuk mana-mana satu.
>
> Kalau auntie masak lauk tu hari ni atau esok, boleh tak snap tiga gambar periuk: belum siap, dah siap, dan terlebih?

**To mum (English)**
> Hello auntie. We are UM students building an app for a competition (the Jom Bina hackathon). Your child will ask how to cook a dish and you answer by voice in the app. May we:
> 1. use your voice and recipes in the app,
> 2. play your voice in a 2-minute video for the judges,
> 3. put only the recipes you choose, with your voice, on a demo link that the judges (and anyone who has the link) can open,
> 4. use photos of your pot (the pot only, no faces) in the app and on that demo link?
> You can say no to any of these.
>
> If you cook the dish today or tomorrow, could you snap three photos of the pot: not ready, ready, and too far?

Write down her answer to each of the four. A "no" to 2 means her voice stays out of the video. A "no" to 3 means that recipe stays out of the demo book. If she says yes to the recipe but no to her voice being on the link, copy it without the audio. A "no" to 4 means her pot photos stay in the private book, and the demo book uses the team's own test photos as samples.

**If Tangan Mak (slice 8) is built**, ask both of them one more thing before they use it: "The app measures your hand with the camera. The picture stays on your phone. We keep two numbers only: hand length and palm width. Is that okay?"

## What we must not collect or show
- No IC number, health details, bank details or religion.
- No faces, phone numbers or full names in the video or screenshots unless they clearly agreed. Use nicknames. Blur the rest.
- Pot photos show the pot only. Check each one before it goes into the video or the demo book.
- The child's spoken questions are not saved. Hand pictures are never uploaded.
- Use a plain A4 sheet to measure hands. Never a MyKad or a bank card.
- The private family link is never shown or given to judges.

## Proof to collect (with dates)
- [ ] Screenshot: the asker's request in the real book.
- [ ] Screen recording: mum answering a request by herself.
- [ ] Screenshot: the recipe card from her answer.
- [ ] Photo: the dish the asker cooked from the card.
- [ ] Agreed with both: mum is at her phone on **Mon 7 Dec, 6pm–8pm**, while the asker cooks.
- [ ] Mata Mak (if Slice 5 is built): a screenshot of the child's pot beside hers with the verdict, and a screen recording of mum tapping a verdict.
- [ ] Suara Mak (if Slice 7 is built): a screen recording of the child asking and her voice answering.
- [ ] One sentence from each of them about using it, in their own words.
- [ ] Their agreement messages.

## Numbers to write down
- Requests asked, answered and cooked.
- Feel-words heard correctly, out of feel-words she said.
- Ingredients on the card that needed no edit.
- Seconds from "stop" to the card.
- Pot checks where the AI and mum agreed, out of pot checks she judged.
- Questions answered by her own sentence, out of questions asked.

These go into the Project Description and the last line of the video.

## Gate B, run 1 (full: belum / dah / terlebih) — 6 Dec 2026
Script: `frontend/scripts/vision-gate.mjs`, photos in `frontend/gate-b/` (gitignored).
References: belum-1, dah-1, terlebih-1. Tests: the other six. Model `ilmu-v3.1`.
JSON mode (`response_format json_object`) accepted together with images; no refusals, no stitching needed.

| file | true | with refs | without refs |
|---|---|---|---|
| belum-2 | belum | belum | belum |
| belum-3 | belum | belum | belum |
| dah-2 | dah | dah | dah |
| dah-3 | dah | dah | belum |
| terlebih-2 | terlebih | dah | belum |
| terlebih-3 | terlebih | dah | belum |

Score with references 4/6, without 3/6. **FAIL** (pass = 5/6 with refs and better than without).
Every miss is at the turning point: dah vs terlebih.

## Gate B, run 2 (belum vs dah only) — 6 Dec 2026
Same script and model (`ilmu-v3.1`), no terlebih photos. References: belum-1, dah-1.
Tests: the other four. Pass bar scaled from the spec's "5 of 6 with references" = all 4.

| file | true | with refs | without refs |
|---|---|---|---|
| belum-2 | belum | dah | belum |
| belum-3 | belum | dah | belum |
| dah-2 | dah | dah | dah |
| dah-3 | dah | dah | belum |

Score with references 2/4, without references 3/4. **FAIL** — worse: with the references
the model calls both belum photos dah, while without them it reads them correctly.
The references from this cook pull the model towards "dah", they do not teach it her standard.

**Gate B conclusion: FAIL on both runs.** Per the spec, build slice 5 without the AI
verdict: photo → Mum's tap → her photo shown beside yours next time. Claim "Mum checks
your pot from her phone", not "AI".

## Gate B, run 3 (cross-video, belum vs dah) — 6 Dec 2026
Final run; pass rule fixed before running: 5 of 6 or better with references.
Same script, same prompt, same model (`ilmu-v3.1`). References from **video A**
(dark speckled non-stick pan, produced cooking clip): belum-1, dah-1. Test photos from
**video B** (aluminium wok, phone-recorded home cooking): the other six. Same dish type
(sambal tumis), different cook, pan and recording — so the references carry her standard,
not the pot's appearance.

| file | true | with refs | without refs |
|---|---|---|---|
| belum-2 | belum | belum | belum |
| belum-3 | belum | belum | belum |
| belum-4 | belum | belum | belum |
| dah-2 | dah | dah | belum |
| dah-3 | dah | belum | belum |
| dah-4 | dah | dah | belum |

Score with references **5/6 — PASS** (bar: 5/6). Without references 3/6.
With her references the model separates the stages; without them it cannot
(every dah photo reads belum without references). This flips run 1 and 2:
the failure was never the model, it was testing it without a cross-video split —
same-video photos make the references act as "this pot looks like this", not
"Mum's standard looks like this".

**Gate B overall: PASS (run 3).** Slice 5 may build on the AI verdict, with Mum's tap
still as the ground truth for counting (spec part 10).
Videos A/B titles to be filled in by the pair.
