"use client";

import { useState } from "react";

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
      setError("tulis satu lauk");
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
        setError(data.error ?? "tak dapat simpan");
        return;
      }
      onCreated(data.recipe.id, data.recipe.title);
    } catch {
      setError("tiada sambungan");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel rise">
      <p className="small-caps" style={{ margin: "0 0 6px" }}>
        tanya mak
      </p>
      <label className="field" htmlFor="dish">
        <span className="field__label">mak, macam mana masak…</span>
        <input
          id="dish"
          className="field__input"
          value={dish}
          onChange={(e) => {
            setDish(e.target.value);
            setError("");
          }}
          placeholder="sambal tumis"
          maxLength={120}
        />
      </label>
      <label className="field" htmlFor="note">
        <span className="field__label">nota</span>
        <textarea
          id="note"
          className="field__input"
          rows={2}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="yang macam raya lepas tu"
          maxLength={280}
        />
      </label>
      {error ? (
        <p className="error-note pop" style={{ marginTop: 0 }}>
          {error}
        </p>
      ) : null}
      <button type="button" className="btn btn--primary btn--block" onClick={submit} disabled={busy}>
        {busy ? "hantar…" : "hantar pada mak"}
      </button>
    </div>
  );
}
