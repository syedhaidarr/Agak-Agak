import { Wordmark } from "@/components/Wordmark";

// A wrong family code or request id shows nothing but this quiet page.
export default function NotFound() {
  return (
    <main className="page">
      <header style={{ textAlign: "center", padding: "12px 0 20px" }}>
        <Wordmark />
      </header>
      <hr className="rule" />
      <p style={{ fontFamily: "var(--font-serif)", fontSize: 22, textAlign: "center" }}>
        Tiada buku di sini.
      </p>
      <p className="muted" style={{ textAlign: "center" }}>
        Semak semula pautan yang diberikan.
      </p>
    </main>
  );
}
