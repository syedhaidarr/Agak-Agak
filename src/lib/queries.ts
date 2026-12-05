import { getSupabase, supabaseConfigured } from "./db";
import type { Clip, Family, Recipe } from "./types";

export interface RecipeWithClips extends Recipe {
  clips: Clip[];
}

export interface BookResult {
  family: Family | null;
  recipes: RecipeWithClips[];
  configured: boolean;
}

// Server-side read used by the family and request pages.
// (mtime bump)
export async function loadBook(code: string): Promise<BookResult> {
  if (!supabaseConfigured()) {
    return { family: null, recipes: [], configured: false };
  }
  const supabase = getSupabase();
  const { data: family } = await supabase
    .from("families")
    .select("id, code, name, is_demo")
    .eq("code", code)
    .maybeSingle();
  if (!family) {
    return { family: null, recipes: [], configured: true };
  }

  const { data: recipes } = await supabase
    .from("recipes")
    .select("id, family_id, title, asked_by, ask_note, status, card, created_at")
    .eq("family_id", family.id)
    .order("created_at", { ascending: false });

  const recipeIds = (recipes ?? []).map((r) => r.id);
  const { data: clips } = recipeIds.length
    ? await supabase
        .from("clips")
        .select("id, recipe_id, audio_path, mime, seconds, transcript, status, created_at")
        .in("recipe_id", recipeIds)
        .order("created_at", { ascending: true })
    : { data: [] as Clip[] };

  const byRecipe = new Map<string, Clip[]>();
  for (const clip of (clips ?? []) as Clip[]) {
    const list = byRecipe.get(clip.recipe_id) ?? [];
    list.push(clip);
    byRecipe.set(clip.recipe_id, list);
  }

  return {
    family: family as Family,
    recipes: (recipes ?? []).map((r) => ({
      ...(r as Recipe),
      clips: byRecipe.get(r.id) ?? [],
    })),
    configured: true,
  };
}
