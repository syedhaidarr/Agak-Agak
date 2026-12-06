"use client";

import { useState } from "react";
import { SendIcon } from "./Icons";

// the child's one-line request: "mak, sambal tumis tu macam mana?"
export function AskForm({
  code,
  nickname,
  onCreated,
}: {
  code: string;
  nickname: string;
  onCreated: (recipeId: string, title: string) => void;
}) {
  const [dish, setDish] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    const title = dish.trim();
    if (!title) {
      setError("Tulis satu lauk nak ditanya.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/recipes?code=${encodeURIComponent(code)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, asked_by: nickname, ask_note: note.trim() || undefined }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Tak dapat simpan soalan.");
        return;
      }
      onCreated(data.recipe.id, data.recipe.title);
    } catch {
      setError("Tiada sambungan. Cuba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card rise">
      <p className="eyebrow" style={{ margin: "0 0 12px" }}>
        Tanya Mak
      </p>
      <label className="field" htmlFor="dish">
        <span className="field__label">Nak belajar masak apa?</span>
        <input
          id="dish"
          className="field__input field__input--serif"
          value={dish}
          onChange={(e) => {
            setDish(e.target.value);
            setError("");
          }}
          placeholder="Sambal tumis udang kering"
          maxLength={120}
        />
      </label>
      <label className="field" htmlFor="note">
        <span className="field__label">
          Nota kecil untuk Mak <span style={{ fontWeight: 400, color: "var(--ink-soft)" }}>(pilihan)</span>
        </span>
        <textarea
          id="note"
          className="field__input"
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="yang macam raya lepas tu, banyak sikit cili"
          maxLength={280}
        />
      </label>
      {error ? (
        <p className="note note--error pop" style={{ marginBottom: 12, padding: "10px 14px" }}>
          {error}
        </p>
      ) : null}
      <button
        type="button"
        className="btn btn--primary btn--hero btn--block"
        onClick={submit}
        disabled={busy}
      >
        {busy ? "Menghantar…" : (<><SendIcon width={19} height={19} /> Tanya Mak</>)}
      </button>
    </div>
  );
}
