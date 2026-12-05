import { NextResponse } from "next/server";
import { getSupabase, supabaseConfigured } from "./db";
import type { Family } from "./types";

/**
 * Every route checks the family code first (spec part 9).
 * Returns null (route continues with a 404) or a NextResponse to send.
 */
export async function requireFamily(
  code: string
): Promise<{ family: Family } | { error: NextResponse }> {
  if (!supabaseConfigured()) {
    return {
      error: NextResponse.json(
        { error: "Supabase is not configured on this server" },
        { status: 500 }
      ),
    };
  }
  const { data, error } = await getSupabase()
    .from("families")
    .select("id, code, name, is_demo")
    .eq("code", code)
    .maybeSingle();

  if (error || !data) {
    // A wrong code must show nothing (PROMPTS.md Slice 1 check).
    return { error: NextResponse.json({ error: "not found" }, { status: 404 }) };
  }
  return { family: data as Family };
}
