import { NextRequest, NextResponse } from "next/server";
import { requireFamily } from "@/lib/api";
import { getSupabase } from "@/lib/db";
import { createClipsUploadUrl } from "@/lib/storage";

// POST /api/clips — new clip row + signed upload URL (spec part 3).
export async function POST(req: NextRequest) {
  const code = new URL(req.url).searchParams.get("code") ?? "";
  const family = await requireFamily(code);
  if ("error" in family) return family.error;

  let body: { recipe_id?: string; mime?: string; seconds?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad body" }, { status: 400 });
  }

  const recipeId = body.recipe_id ?? "";
  const mime = body.mime ?? "";
  const seconds = Number.isFinite(body.seconds) ? Math.round(Number(body.seconds)) : null;
  if (!recipeId || !mime) {
    return NextResponse.json({ error: "recipe_id and mime are required" }, { status: 400 });
  }

  // The recipe must belong to this family.
  const { data: recipe } = await getSupabase()
    .from("recipes")
    .select("id")
    .eq("id", recipeId)
    .eq("family_id", family.family.id)
    .maybeSingle();
  if (!recipe) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  // ILMU reads the format from the file extension; match it to the mime (part 2).
  const ext = mime.includes("mp4") ? "m4a" : "webm";

  const { data: clip, error } = await getSupabase()
    .from("clips")
    .insert({ recipe_id: recipeId, mime, seconds, status: "new" })
    .select("id")
    .single();
  if (error || !clip) {
    return NextResponse.json({ error: "Could not create the clip" }, { status: 500 });
  }

  const path = `${recipeId}/${clip.id}.${ext}`;
  await getSupabase().from("clips").update({ audio_path: path }).eq("id", clip.id);

  let upload;
  try {
    upload = await createClipsUploadUrl(path);
  } catch (e) {
    return NextResponse.json(
      { error: `Could not get an upload URL: ${(e as Error).message}` },
      { status: 500 }
    );
  }

  return NextResponse.json({ clipId: clip.id, path, ext, uploadUrl: upload.url });
}
