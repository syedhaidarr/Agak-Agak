import { notFound } from "next/navigation";
import { loadBook } from "@/lib/queries";
import { RequestScreen } from "@/components/RequestScreen";

export const dynamic = "force-dynamic";

// GET /f/[code]/r/[id] — one request or recipe (spec part 9).
export default async function RequestPage({
  params,
}: {
  params: { code: string; id: string };
}) {
  const { family, recipes, configured } = await loadBook(params.code);

  if (!configured) {
    return (
      <main className="page">
        <p className="error-note">
          Supabase belum dikonfigurasi pada server ini. Lihat README untuk persediaan.
        </p>
      </main>
    );
  }

  if (!family) notFound();

  const recipe = recipes.find((r) => r.id === params.id);
  if (!recipe) notFound();

  const appUrl =
    process.env.PUBLIC_APP_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");

  return (
    <RequestScreen
      code={params.code}
      recipe={{
        id: recipe.id,
        family_id: recipe.family_id,
        title: recipe.title,
        asked_by: recipe.asked_by,
        ask_note: recipe.ask_note,
        status: recipe.status,
        card: recipe.card,
        created_at: recipe.created_at,
      }}
      clips={recipe.clips}
      appUrl={appUrl}
    />
  );
}
