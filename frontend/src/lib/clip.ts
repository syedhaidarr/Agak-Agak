import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Shared clip lookup for the clips routes: a clip is reachable only through
 * its recipe's family, so a clip from another family comes back as null
 * (the routes answer 404, same as a missing clip — spec part 8).
 */
export async function findFamilyClip(
  supabase: SupabaseClient,
  clipId: string,
  familyId: string,
  statusIn?: string[]
) {
  let query = supabase
    .from("clips")
    .select("id, audio_path, status, recipes!inner(family_id)")
    .eq("id", clipId)
    .eq("recipes.family_id", familyId);
  if (statusIn) query = query.in("status", statusIn);
  const { data } = await query.maybeSingle();
  return data ?? null;
}
