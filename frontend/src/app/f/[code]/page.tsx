import { notFound } from "next/navigation";
import { loadBook } from "@/lib/queries";
import { FamilyBook } from "@/components/FamilyBook";

export const dynamic = "force-dynamic";

// GET /f/[code] — the recipe book page (spec part 9).
export default async function FamilyPage({
  params,
}: {
  params: { code: string };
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

  // A wrong code shows nothing.
  if (!family) notFound();

  const requestLink =
    process.env.PUBLIC_APP_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "");

  return <FamilyBook code={params.code} recipes={recipes} requestLink={requestLink} />;
}
