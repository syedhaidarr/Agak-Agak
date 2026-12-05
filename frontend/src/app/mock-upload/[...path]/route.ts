import { NextRequest, NextResponse } from "next/server";

// Dev-only mock: accepts the browser's direct upload PUT so the ClipRecorder's
// success path can be walked without Supabase. AGAK_DEV_MOCK=1 only.
export const dynamic = "force-dynamic";

export async function PUT(req: NextRequest) {
  if (process.env.AGAK_DEV_MOCK !== "1" || process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }
  return new NextResponse(null, { status: 200 });
}
