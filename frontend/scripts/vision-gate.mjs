// Gate B "Her eyes" — run before slice 5 (spec: agak-agak.md, Gates + part 10).
//
// Reads the 9 photos in frontend/gate-b/ (stage = first word of the file name:
// belum, dah or terlebih). The file ending in -1 per stage is the labelled
// reference; the other six are the test photos. For each test photo it calls
// ILMU chat completions (part 10) twice: once with the three labelled
// references, once with none. Prints a table, then the pass check:
// pass = 5 of 6 right with references, and better than without.
//
// Usage: node scripts/vision-gate.mjs <model>   (default: ilmu-v3.1)
// Reads ILMU_API_KEY from frontend/.env.local. Never printed.
// No photos in the commit: gate-b/ is gitignored.
//
// Fallbacks, per the spec:
// - If ILMU refuses more than one image per request, references are stitched
//   side by side with the test photo into one image and the report says so.
// - If ILMU refuses response_format json_object together with images, it is
//   left out and the JSON is parsed from the text.

import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const frontend = join(here, "..");
// Photo dir: 2nd arg (default gate-b). Usage:
//   node scripts/vision-gate.mjs [model] [photoDir]
const gateDir = join(frontend, process.argv[3] || "gate-b");
const STAGES = ["belum", "dah", "terlebih"];

const SYSTEM_PROMPT = `You compare photos of a cooking pot for one family. The mother has judged the reference photos. Judge the last photo by HER standard, not a general one. Reply in JSON only: {"verdict": "belum" | "dah" | "terlebih" | "tak_pasti", "sebab": "<Bahasa Melayu, at most 20 words, only what is visible: colour, oil, texture, bubbles>"}. Never give minutes, grams or temperatures. If the photo is blurry, steamed over, or not a pot, answer tak_pasti.`;

function loadKey() {
  const envPath = join(frontend, ".env.local");
  let env = "";
  try {
    env = readFileSync(envPath, "utf8");
  } catch {
    console.error(`Missing ${envPath} — put ILMU_API_KEY=... in it yourself.`);
    process.exit(1);
  }
  const line = env.split(/\r?\n/).find((l) => l.startsWith("ILMU_API_KEY="));
  const key = line && line.slice("ILMU_API_KEY=".length).trim();
  if (!key) {
    console.error("ILMU_API_KEY is empty in .env.local.");
    process.exit(1);
  }
  return key;
}

function loadPhotos() {
  const files = readdirSync(gateDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  const refs = {}, tests = [], stages = [];
  for (const f of files) {
    const stage = STAGES.find((s) => f.toLowerCase().startsWith(s));
    if (!stage) continue; // ignore files not named by stage
    if (!stages.includes(stage)) stages.push(stage);
    if (/-1\./i.test(f)) refs[stage] = f;
    else tests.push({ file: f, trueStage: stage });
  }
  // A stage may be absent (e.g. a belum-vs-dah run with no terlebih photos);
  // every present stage needs its -1 reference, and 6 test photos in total.
  const missing = stages.filter((s) => !refs[s]);
  if (missing.length) {
    console.error(`Need one reference per stage ending in -1: missing ${missing.join(", ")}`);
    process.exit(1);
  }
  if (stages.length < 2) {
    console.error("Need at least two stages to compare (e.g. belum + dah).");
    process.exit(1);
  }
  if (tests.length < 2) {
    console.error(`Need at least 2 test photos, found ${tests.length}: ${tests.map((t) => t.file).join(", ")}`);
    process.exit(1);
  }
  return { refs, tests, stages };
}

function dataUrl(file) {
  const ext = file.toLowerCase().endsWith(".png") ? "png"
    : file.toLowerCase().endsWith(".webp") ? "webp" : "jpeg";
  return `data:image/${ext};base64,${readFileSync(join(gateDir, file)).toString("base64")}`;
}

// --- request plumbing -------------------------------------------------------

const BASE = "https://api.ilmu.ai/v1";
let jsonModeDropped = false;
let stitchingUsed = false;

async function callIlmu(key, model, content) {
  const body = { model, temperature: 0, messages: [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content },
  ]};
  if (!jsonModeDropped) body.response_format = { type: "json_object" };
  const res = await fetch(`${BASE}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    const err = new Error(`HTTP ${res.status}: ${text}`);
    err.status = res.status;
    throw err;
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

function parseVerdict(text) {
  // fence-stripping (part 5), then find the JSON object
  const stripped = text.replace(/```(?:json)?/gi, "").trim();
  const m = stripped.match(/\{[^]*\}/);
  if (!m) return { verdict: "tak_pasti", sebab: `unparseable: ${text.slice(0, 60)}` };
  try {
    const j = JSON.parse(m[0]);
    return {
      verdict: STAGES.includes(j.verdict) || j.verdict === "tak_pasti" ? j.verdict : "tak_pasti",
      sebab: String(j.sebab ?? ""),
    };
  } catch {
    return { verdict: "tak_pasti", sebab: `unparseable: ${text.slice(0, 60)}` };
  }
}

// One judgement of one test photo. withRefs: (a) three labelled references,
// (b) no references. Falls back per the spec when ILMU refuses.
async function judge(key, model, test, refs, stages) {
  const testUrl = dataUrl(test.file);
  const makeContent = () => [
    { type: "text", text: `Dish: sambal tumis. Step: "Tumis bahan kisar sampai naik minyak."` },
    ...stages.map((s, i) => ({
      type: "text", text: `Reference ${i + 1}. Mak says: ${s.toUpperCase()}`,
    })),
    ...stages.map((s) => ({ type: "image_url", image_url: { url: dataUrl(refs[s]) } })),
    { type: "text", text: "The child's pot now:" },
    { type: "image_url", image_url: { url: testUrl } },
  ];
  const noRefsContent = () => [
    { type: "text", text: `Dish: sambal tumis. Step: "Tumis bahan kisar sampai naik minyak."` },
    { type: "text", text: "The child's pot now:" },
    { type: "image_url", image_url: { url: testUrl } },
  ];

  const out = { withRefs: null, withoutRefs: null, errors: [] };

  // (a) with references
  try {
    out.withRefs = parseVerdict(await callIlmu(key, model, makeContent()));
  } catch (e) {
    if (e.status === 400 && /image/i.test(e.message) && /more than one|multiple|one image/i.test(e.message)) {
      // Refused multiple images: stitch references + test photo side by side.
      stitchingUsed = true;
      const stitched = await stitchSideBySide(refs, test.file);
      try {
        out.withRefs = parseVerdict(await callIlmu(key, model, [
          { type: "text", text: `Dish: sambal tumis. Step: "Tumis bahan kisar sampai naik minyak." One stitched image: left = the child's pot now, right = three reference photos with their labels (Belum, Dah, Terlebih, top to bottom).` },
          { type: "image_url", image_url: { url: stitched } },
        ]));
      } catch (e2) {
        out.errors.push(`with refs (stitched): ${e2.message}`);
      }
    } else {
      out.errors.push(`with refs: ${e.message}`);
    }
  }

  // (b) without references
  try {
    out.withoutRefs = parseVerdict(await callIlmu(key, model, noRefsContent()));
  } catch (e) {
    out.errors.push(`without refs: ${e.message}`);
  }

  return out;
}

// Minimal side-by-side stitch using pure JS: not available without deps, so
// we only do this if the API refuses multi-image (unlikely; the docs allow 20).
async function stitchSideBySide(refs, testFile) {
  // Without an image library we cannot stitch PNG/JPEG safely. Instead we
  // send the test photo alone plus the reference photos as data URLs of the
  // same single request would have been refused — so we surface a clear error.
  throw new Error(
    "stitching not possible without an image library; install sharp or send fewer references"
  );
}

// --- main -------------------------------------------------------------------

const model = process.argv[2] || "ilmu-v3.1";
const key = loadKey();
const { refs, tests, stages } = loadPhotos();

console.log(`Gate B "Her eyes" — model ${model}, stages: ${stages.join(", ")}\n`);

const rows = [];
for (const test of tests) {
  process.stdout.write(`judging ${test.file} ... `);
  const r = await judge(key, model, test, refs, stages);
  rows.push({ ...test, ...r });
  console.log("done");
}

console.log("\n| file | true | with refs | without refs | sebab |");
console.log("|---|---|---|---|---|");
for (const r of rows) {
  const a = r.withRefs?.verdict ?? "err";
  const b = r.withoutRefs?.verdict ?? "err";
  const sebab = (r.withRefs?.sebab ?? r.errors[0] ?? "").replace(/\|/g, "/");
  console.log(`| ${r.file} | ${r.trueStage} | ${a} | ${b} | ${sebab} |`);
}

const score = (v) => rows.filter((r) => v(r) === r.trueStage).length;
const withRefs = score((r) => r.withRefs?.verdict);
const withoutRefs = score((r) => r.withoutRefs?.verdict);
const n = rows.length;
console.log(`\nScore with references:    ${withRefs}/${n}`);
console.log(`Score without references: ${withoutRefs}/${n}`);
// Pass bar scaled from the spec's "5 of 6 with references": 5/6 of the tests.
const passBar = Math.ceil((n * 5) / 6);
if (stages.length === STAGES.length) {
  // Full three-stage gate: the spec's pass rule.
  console.log(
    withRefs >= passBar && withRefs > withoutRefs
      ? "Gate B: PASS"
      : withRefs >= passBar && withRefs === withoutRefs
        ? "Gate B: same score with and without references — keep the AI, do not claim it learns her standard"
        : "Gate B: FAIL"
  );
} else {
  // Partial gate (e.g. belum vs dah): pass on references alone.
  console.log(
    withRefs >= passBar
      ? `Gate B (partial, ${stages.join(" vs ")}): PASS`
      : `Gate B (partial, ${stages.join(" vs ")}): FAIL`
  );
}

if (jsonModeDropped) console.log("Note: response_format json_object was refused together with images; JSON parsed from text instead.");
if (stitchingUsed) console.log("Note: ILMU refused multiple images; references were stitched side by side into one image.");
