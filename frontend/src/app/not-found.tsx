import { Wordmark } from "@/components/Wordmark";

// a wrong family code or request id shows nothing but this quiet page.
export default function NotFound() {
  return (
    <main className="page">
      <header style={{ textAlign: "center", padding: "12px 0 20px" }}>
        <Wordmark />
      </header>
      <hr className="rule" />
      <p className="rise" style={{ fontSize: 22, fontWeight: 600, textAlign: "center" }}>
        tiada buku di sini
      </p>
      <p className="muted" style={{ textAlign: "center" }}>
        semak pautan
      </p>
    </main>
  );
}
