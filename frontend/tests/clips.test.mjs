import { test } from "node:test";
import assert from "node:assert/strict";
import { findFamilyClip } from "../src/lib/clip.ts";

// A tiny mock of the supabase query builder for the clips lookup:
// captures .eq/.in filters and honours the recipes!inner(family_id) join.
function mockClient(clips, recipes, captured) {
  return {
    from() {
      const q = {
        select() { return q; },
        eq(col, val) {
          if (col === "recipes.family_id") captured.familyId = val;
          if (col === "id") captured.clipId = val;
          return q;
        },
        in(col, vals) {
          if (col === "status") captured.statusIn = vals;
          return q;
        },
        async maybeSingle() {
          const clip = clips.find((c) => c.id === captured.clipId);
          if (!clip) return { data: null };
          if (captured.statusIn && !captured.statusIn.includes(clip.status)) {
            return { data: null };
          }
          const recipe = recipes.find((r) => r.id === clip.recipe_id);
          if (!recipe || recipe.family_id !== captured.familyId) return { data: null };
          return { data: { ...clip } };
        },
      };
      return q;
    },
  };
}

const FAMILY_A = "family-a-uuid";
const FAMILY_B = "family-b-uuid";
const recipeA = { id: "recipe-a", family_id: FAMILY_A };
const recipeB = { id: "recipe-b", family_id: FAMILY_B };
const clipB = { id: "clip-b", recipe_id: "recipe-b", audio_path: "b.webm", status: "uploaded" };
const clipA = { id: "clip-a", recipe_id: "recipe-a", audio_path: "a.webm", status: "uploaded" };

test("a valid code with another family's clip gives 404 (lookup returns null)", async () => {
  const captured = {};
  const db = mockClient([clipB], [recipeA, recipeB], captured);
  const clip = await findFamilyClip(db, "clip-b", FAMILY_A);
  assert.equal(clip, null);
  // confirms the family filter was actually applied
  assert.equal(captured.familyId, FAMILY_A);
  assert.equal(captured.clipId, "clip-b");
});

test("own family's clip is returned", async () => {
  const captured = {};
  const db = mockClient([clipA], [recipeA, recipeB], captured);
  const clip = await findFamilyClip(db, "clip-a", FAMILY_A, ["uploaded", "audio_only"]);
  assert.equal(clip.id, "clip-a");
  assert.equal(captured.familyId, FAMILY_A);
  assert.deepEqual(captured.statusIn, ["uploaded", "audio_only"]);
});

test("status filter is honoured: a 'new' clip is not playable", async () => {
  const captured = {};
  const unuploaded = { id: "clip-c", recipe_id: "recipe-a", audio_path: "c.webm", status: "new" };
  const db = mockClient([unuploaded], [recipeA, recipeB], captured);
  const clip = await findFamilyClip(db, "clip-c", FAMILY_A, ["uploaded", "audio_only"]);
  assert.equal(clip, null);
});

test("missing clip id returns null", async () => {
  const captured = {};
  const db = mockClient([clipA], [recipeA, recipeB], captured);
  const clip = await findFamilyClip(db, "no-such-clip", FAMILY_A);
  assert.equal(clip, null);
});
