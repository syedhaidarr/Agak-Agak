"use client";

import { useState } from "react";

// The child's one-line request: "Mak, sambal tumis tu macam mana?"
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
      setError("Tulis satu lauk yang nak ditanya.");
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
      setError("Tak dapat hubungi server. Cuba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel">
      <p className="small-caps" style={{ margin: "0 0 6px" }}>
        Tanya Mak
      </p>
      <label className="field" htmlFor="dish">
        <span className="field__label">Mak, macam mana masak…</span>
        <input
          id="dish"
          className="field__input"
          value={dish}
          onChange={(e) => {
            setDish(e.target.value);
            setError("");
          }}
          placeholder="contoh: sambal tumis"
          maxLength={120}
        />
      </label>
      <label className="field" htmlFor="note">
        <span className="field__label">Nota kecil (pilihan)</span>
        <textarea
          id="note"
          className="field__input"
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="contoh: yang macam raya lepas tu, banyak sikit cili"
          maxLength={280}
        />
      </label>
      {error ? (
        <p className="error-note" style={{ marginTop: 0 }}>
          {error}
        </p>
      ) : null}
      <button type="button" className="btn btn--primary btn--block" onClick={submit} disabled={busy}>
        {busy ? "Simpan…" : "Hantar pada Mak"}
      </button>
    </div>
  );
}
