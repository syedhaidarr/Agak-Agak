import { Wordmark } from "@/components/Wordmark";

// a wrong family code or request id shows nothing but this quiet page.
export default function NotFound() {
  return (
    <main className="page page--narrow" style={{ paddingTop: 64 }}>
      <div className="card center rise">
        <Wordmark />
        <p
          style={{
            fontFamily: "var(--font-display), Georgia, serif",
            fontSize: 20,
            fontWeight: 600,
            margin: "14px 0 4px",
          }}
        >
          Tiada buku di sini.
        </p>
        <p className="muted" style={{ margin: 0 }}>
          Semak semula pautan yang diberikan.
        </p>
      </div>
    </main>
  );
}
