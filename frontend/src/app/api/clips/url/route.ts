import { NextRequest, NextResponse } from "next/server";
import { requireFamily } from "@/lib/api";
import { getSupabase } from "@/lib/db";
import { findFamilyClip } from "@/lib/clip";
import { createClipsDownloadUrl } from "@/lib/storage";

// GET /api/clips/url?code=..&clip=.. — a signed playback URL that expires.
// Signed fresh each time, so nothing public is exposed.
export async function GET(req: NextRequest) {
  const params = new URL(req.url).searchParams;
  const code = params.get("code") ?? "";
  const clipId = params.get("clip") ?? "";
  const family = await requireFamily(code);
  if ("error" in family) return family.error;
  if (!clipId) {
    return NextResponse.json({ error: "clip is required" }, { status: 400 });
  }

  // Only clips in this family's recipes (join through recipe_id).
  const clip = await findFamilyClip(
    getSupabase(),
    clipId,
    family.family.id,
    ["uploaded", "audio_only"]
  );
  if (!clip || !clip.audio_path) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  let url: string;
  try {
    url = await createClipsDownloadUrl(clip.audio_path, 3600);
  } catch (e) {
    return NextResponse.json(
      { error: `Could not sign the clip: ${(e as Error).message}` },
      { status: 500 }
    );
  }
  return NextResponse.json({ url });
}
