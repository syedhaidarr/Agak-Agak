import { NextRequest, NextResponse } from "next/server";
import { requireFamily } from "@/lib/api";
import { getSupabase } from "@/lib/db";

// POST /api/recipes — the child's Tanya Mak request.
export async function POST(req: NextRequest) {
  const code = new URL(req.url).searchParams.get("code") ?? "";
  const family = await requireFamily(code);
  if ("error" in family) return family.error;

  let body: { title?: string; asked_by?: string; ask_note?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad body" }, { status: 400 });
  }

  const title = (body.title ?? "").trim();
  if (!title) {
    return NextResponse.json({ error: "What dish do you want to ask about?" }, { status: 400 });
  }

  const { data, error } = await getSupabase()
    .from("recipes")
    .insert({
      family_id: family.family.id,
      title: title.slice(0, 120),
      asked_by: body.asked_by?.trim().slice(0, 40) || null,
      ask_note: body.ask_note?.trim().slice(0, 280) || null,
      status: "asked",
    })
    .select("id, title, status")
    .single();

  if (error || !data) {
    return NextResponse.json({ error: "Could not save the request" }, { status: 500 });
  }
  return NextResponse.json({ recipe: data });
}
