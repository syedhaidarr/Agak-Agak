# Agak-Agak: start here

One page for the team. Read this first, then `agak-agak.md` (the full plan, version 3).

## What we are building
A child away from home asks "Mak, how do you cook this?". Mum answers by voice. The app turns her answer into a recipe card in her own words. Then it brings her senses to the child's stove:
- **Mata Mak** (hero): the child snaps the pot, and the app checks it against Mum's own photos and verdicts. "Belum. Minyak belum pecah."
- **Suara Mak** (bonus): the child asks aloud, and Mum's own recording answers.
- **Tangan Mak** (bonus): the phone measures both hands and converts her handful.

**Deadline: Tue 8 Dec, 11:59am.** Last commit by **Mon 7 Dec, 11:59pm**. Aim to submit Monday night.
**Scoring:** it works 40%, a real person used it 30%, creativity 20%, demo 10%. Scoring is AI-assisted, so the README and the description must say plainly what the app does.

## Be honest about time
On Sat 5 Dec there was no repo in Marcus's GitHub account and no named pair. ATOX ends Sunday about 4:30pm. We have Sunday evening and Monday.
- **We aim for:** slices 1 to 6 (the card, Mata Mak and the demo book).
- **Bonus:** slice 7, then slice 8. Whatever is not built is our plan for Finals Day.
- **We only claim what is live.** The spec has the exact pitch for each level ("What we say about it").

## Four rules that can disqualify us
1. **ILMUcode writes the code** (T&C 8.2). Other AI tools are fine for planning, the README and the demo script. If another tool writes any code, log it in `TOOLS.md` the same day: which files and why.
2. **Commit often.** The organiser may read our commit history. Small commits with clear messages. Never squash or rewrite history.
3. **No keys in the repo.** Keys live only in `.env.local` on the builder's laptop and in Vercel's settings. Do not paste keys into the group chat or into ILMUcode's chat.
4. **Real users are outside the team, and they agreed.** A teammate asking or cooking does not count. Faking use means disqualification. See `PROOF.md`.

## Files in this pack
| File | What it is | Where it goes |
|---|---|---|
| `agak-agak.md` | The full plan. ILMUcode reads it as the spec. | Repo root |
| `PROMPTS.md` | One prompt per slice to paste into ILMUcode | Repo `docs/` |
| `TOOLS.md` | Log of any code not written by ILMUcode | Repo root |
| `PROOF.md` | Consent messages and the proof checklist | Repo `docs/` |
| `START-HERE.md` | This page | Repo `docs/` |

## Tonight (Sat 5 Dec). None of this needs code.
1. **Check the team is registered** on hackathon.ilmu.ai. Registration closed on 25 Nov, so if we are not in, nothing below matters. (Not checked yet.)
2. **Name the pair.** An asker outside the team who can cook on Monday evening, and their mum or grandma, who explains cooking in English, BM or Mandarin.
3. **Send the consent messages** in `PROOF.md`. Keep the replies.
4. **Ask Mum for one voice note** on WhatsApp: how she cooks the dish. And ask whether she will cook it on Sunday or Monday and snap three photos of her pot (not ready, ready, too far).
5. **Agree a time:** the asker cooks on Mon 7 Dec, 6pm–8pm, and Mum is at her phone then.
6. **Install ILMUcode**, create the GitHub repo, copy this pack in as in the table, and commit it.

**Sunday noon:** if either of the pair has not said yes, pick another pair then. Not later. The teammate who looks after the pair owns this check; the builder is at ATOX's own noon submission.

## Setup, in this order
1. **GitHub:** one person creates a new repo and adds the others. Judges must be able to open it.
2. **Supabase:** one person creates a project. Slice 1 needs its URL and its service-role key (a secret key for the server only).
3. **Vercel:** connect the repo after Slice 1. Add the keys in Vercel's settings (Environment Variables). The simplest way is that the builder owns the Vercel project. (Not checked: whether the free plan deploys commits pushed by teammates.)
4. **ILMU API key:** needed from Slice 2. Server only.

## Who does what (a suggestion, change it to fit the team)
- **Builder:** runs ILMUcode, one slice at a time. Only the builder needs the keys.
- **Pair and proof:** looks after the asker and the mum, runs Gate B's photos, collects proof (`PROOF.md`).
- **Video and submission:** demo video (2 minutes at most), README, submission form.

**One builder at a time.** Each slice builds on the last one. To hand over: push, tell the next person, and they start with Prompt 0.

## How to build
1. Open `PROMPTS.md`. Paste **one** prompt into ILMUcode. Wait until it stops.
2. Do the **Check it yourself** list under that prompt, on a real phone.
3. If something fails, use the **Fix** prompt. If the same problem is still there after two tries, stop and tell the team.
4. Push. Tick the slice in `PROMPTS.md`. Next prompt.

**Phones only allow recording and the camera on an `https` link.** So put the app on Vercel straight after Slice 1 and test from that link.

## Three gates (details in the spec, under "Gates")
| Gate | Before | Question |
|---|---|---|
| A | Slice 2 | Does ILMU understand her real voice note? |
| B | Slice 5 | Can the AI tell belum, dah and terlebih from photos, and do Mum's photos help? |
| C | Slice 7 | Are her clips cut cleanly at her pauses? |

Each gate has a fallback inside the app. There is no time left to switch to another idea.

## Days
| When | Build | The pair |
|---|---|---|
| Sat 5 Dec, tonight | Repo, ILMUcode, commit the pack | Named, asked, voice note requested |
| Sun 6 Dec | 6pm–midnight: Slice 1, online, Gate A, Slice 2. Gate B photos. | By noon: both said yes. By night: her voice note is in. |
| Mon 7 Dec, morning | Slices 3 and 4, then Gate B and Slice 5 | 11am: they get the link. Child asks, Mum answers. |
| Mon 7 Dec, 3pm | **Start Slice 6 no matter what** | |
| Mon 7 Dec, evening | Fixes. Slice 7 only if all checks pass. | **6pm–8pm: the child cooks dinner from the card, Mum at her phone.** Proof collected. |
| Mon 7 Dec, 10pm | README, video, last commit before 11:59pm | |
| Tue 8 Dec | No new code. Submit by 10am. | |

## What we do not know yet
- These prompts have not been run in ILMUcode. The first builder should tell the team what it actually did with Prompt 1.
- Whether ILMU's speech-to-text understands her voice (Gate A).
- Whether the AI can judge a pot (Gate B). Nothing about this has been tested.
- Whether the sponsored credit pays for the app's AI calls. Slice 2 will show it.
- The live link must stay up until **14 Dec**, and until Finals Day in January for the Top 10.
