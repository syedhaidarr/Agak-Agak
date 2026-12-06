import { NextRequest, NextResponse } from "next/server";
import { requireFamily } from "@/lib/api";
import { getSupabase } from "@/lib/db";
import { findFamilyClip } from "@/lib/clip";

// POST /api/clips/played — mark the clip uploaded once the browser's
// direct upload to Supabase Storage has succeeded.
export async function POST(req: NextRequest) {
  const code = new URL(req.url).searchParams.get("code") ?? "";
  const family = await requireFamily(code);
  if ("error" in family) return family.error;

  let body: { clip_id?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad body" }, { status: 400 });
  }
  if (!body.clip_id) {
    return NextResponse.json({ error: "clip_id is required" }, { status: 400 });
  }

  // Only clips in this family's recipes (join through recipe_id).
  const clip = await findFamilyClip(getSupabase(), body.clip_id, family.family.id);
  if (!clip) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const { error } = await getSupabase()
    .from("clips")
    .update({ status: "uploaded" })
    .eq("id", clip.id);
  if (error) {
    return NextResponse.json({ error: "Could not update the clip" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
