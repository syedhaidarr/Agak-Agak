"use client";

import { useEffect, useState } from "react";
import { loadIdentity, type Identity } from "@/lib/identity";
import { RoleGate } from "./RoleGate";
import { ClipRecorder } from "./ClipRecorder";
import { ClipPlayer } from "./ClipPlayer";
import { Wordmark } from "./Wordmark";
import type { Clip, Recipe } from "@/lib/types";
import { formatDistanceToNow } from "@/lib/time";

export function RequestScreen({
  code,
  recipe,
  clips,
  appUrl,
}: {
  code: string;
  recipe: Recipe;
  clips: Clip[];
  appUrl: string;
}) {
  const [identity, setIdentity] = useState<Identity | null | undefined>(undefined);
  const [savedClips, setSavedClips] = useState<Clip[]>(clips);

  useEffect(() => {
    setIdentity(loadIdentity());
  }, []);

  function switchRole() {
    window.localStorage.removeItem("agak-agak-identity-v1");
    setIdentity(null);
  }

  if (identity === undefined) {
    return (
      <main className="page">
        <p className="muted pulse">buka…</p>
      </main>
    );
  }

  if (identity === null) {
    return (
      <main className="page">
        <header style={{ textAlign: "center", padding: "12px 0 20px" }}>
          <Wordmark />
        </header>
        <p className="small-caps" style={{ textAlign: "center", margin: "0 0 8px" }}>
          anak nak belajar
        </p>
        <h2 className="dish-title rise" style={{ textAlign: "center" }}>{recipe.title}</h2>
        <hr className="rule" />
        <RoleGate onReady={setIdentity} />
      </main>
    );
  }

  const isMak = identity.role === "mak";
  const origin = appUrl || (typeof window !== "undefined" ? window.location.origin : "");
  const link = `${origin}/f/${code}/r/${recipe.id}`;
  const shareMessage = `anak nak belajar: ${recipe.title}. jawab guna suara kat sini: ${link}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  return (
    <main className="page">
      <header style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
        <a
          href={`/f/${code}`}
          className="muted"
          style={{ textDecoration: "none", color: "inherit", display: "inline-flex", minHeight: 44, alignItems: "center" }}
        >
          ← buku
        </a>
        <Wordmark small />
        <button
          type="button"
          onClick={switchRole}
          className="muted"
          style={{
            marginLeft: "auto",
            background: "none",
            border: 0,
            padding: "6px 2px",
            minHeight: 44,
            cursor: "pointer",
            font: "inherit",
            textDecoration: "underline",
            textUnderlineOffset: 3,
          }}
        >
          tukar
        </button>
      </header>
      <hr className="rule rule--strong" />

      <section className="rise">
        <p className="small-caps">anak nak belajar</p>
        <h2 className="dish-title" style={{ margin: "4px 0 8px" }}>{recipe.title}</h2>
        {recipe.ask_note ? (
          <p className="muted" style={{ fontStyle: "italic", margin: "0 0 6px" }}>
            “{recipe.ask_note}”
          </p>
        ) : null}
        {recipe.asked_by ? (
          <p className="muted" style={{ margin: 0 }}>
            {recipe.asked_by} · {formatDistanceToNow(recipe.created_at)}
          </p>
        ) : null}
      </section>

      <hr className="rule" />

      {isMak ? (
        <section aria-labelledby="answer-heading" className="rise-d1">
          <ClipRecorder
            code={code}
            recipeId={recipe.id}
            onSaved={(saved) => {
              setSavedClips((prev) => [
                ...prev,
                {
                  id: saved.clipId,
                  recipe_id: recipe.id,
                  audio_path: null,
                  mime: "",
                  seconds: null,
                  transcript: null,
                  status: "uploaded",
                  created_at: new Date().toISOString(),
                },
              ]);
            }}
          />
        </section>
      ) : (
        <section aria-labelledby="waiting-answer" className="pending-note rise-d1">
          <p id="waiting-answer" style={{ margin: 0, fontWeight: 500 }}>
            {savedClips.length === 0 ? "menunggu mak" : "mak dah jawab"}
          </p>
          {savedClips.length === 0 ? (
            <a className="btn btn--primary" href={whatsappHref} target="_blank" rel="noreferrer" style={{ marginTop: 10 }}>
              hantar pada mak
            </a>
          ) : null}
        </section>
      )}

      {savedClips.length > 0 ? (
        <section aria-labelledby="clips-heading" className="rise-d2" style={{ marginTop: 24 }}>
          <h3 id="clips-heading" className="small-caps">
            suara mak
          </h3>
          {savedClips.map((clip, i) => (
            <div className="panel" key={clip.id} style={{ marginBottom: 12 }}>
              <ClipPlayer
                code={code}
                clipId={clip.id}
                label={`klip ${i + 1}${clip.seconds ? ` · ${clip.seconds}s` : ""}`}
              />
            </div>
          ))}
        </section>
      ) : null}
    </main>
  );
}
