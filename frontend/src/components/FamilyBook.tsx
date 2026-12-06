"use client";

import { useEffect, useState } from "react";
import { loadIdentity, type Identity } from "@/lib/identity";
import { RoleGate } from "./RoleGate";
import { AskForm } from "./AskForm";
import { Wordmark } from "./Wordmark";
import type { RecipeWithClips } from "@/lib/queries";

function statusLabel(recipe: RecipeWithClips): string {
  return recipe.status === "answered" ? "dah dijawab" : "menunggu mak";
}

export function FamilyBook({
  code,
  recipes,
  requestLink,
}: {
  code: string;
  recipes: RecipeWithClips[];
  requestLink: string;
}) {
  const [identity, setIdentity] = useState<Identity | null | undefined>(undefined);

  useEffect(() => {
    setIdentity(loadIdentity());
  }, []);

  if (identity === undefined) {
    return (
      <main className="page">
        <p className="muted pulse">buka buku…</p>
      </main>
    );
  }

  if (identity === null) {
    return (
      <main className="page">
        <header style={{ textAlign: "center", padding: "12px 0 20px" }}>
          <Wordmark />
        </header>
        <RoleGate onReady={setIdentity} />
      </main>
    );
  }

  const waiting = recipes.filter((r) => r.status === "asked");

  function switchRole() {
    window.localStorage.removeItem("agak-agak-identity-v1");
    setIdentity(null);
  }

  return (
    <main className="page">
      <header style={{ display: "flex", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
        <Wordmark small />
        <p className="muted" style={{ margin: 0, flex: 1 }}>
          {identity.nickname}
        </p>
        <button
          type="button"
          onClick={switchRole}
          className="muted"
          style={{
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

      {identity.role === "mak" ? (
        <section aria-labelledby="waiting-heading" className="rise" style={{ marginBottom: 24 }}>
          <h2 id="waiting-heading" className="small-caps">
            menunggu mak
          </h2>
          {waiting.length === 0 ? (
            <p className="muted">tiada soalan</p>
          ) : (
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {waiting.map((recipe) => (
                <li key={recipe.id} style={{ marginBottom: 12 }}>
                  <a className="btn btn--primary" href={`/f/${code}/r/${recipe.id}`}>
                    jawab: {recipe.title}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <section aria-labelledby="ask-heading" className="rise" style={{ marginBottom: 24 }}>
          <AskForm
            code={code}
            nickname={identity.nickname}
            onCreated={(recipeId, title) => {
              const origin = requestLink || window.location.origin;
              const url = `${origin}/f/${code}/r/${recipeId}`;
              const message = `mak, macam mana masak ${title}? jawab guna suara kat sini: ${url}`;
              window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
              window.location.href = `/f/${code}/r/${recipeId}`;
            }}
          />
        </section>
      )}

      <hr className="rule" />

      <section aria-labelledby="contents-heading" className="rise-d1">
        <h2 id="contents-heading" className="small-caps">
          isi buku
        </h2>
        {recipes.length === 0 ? (
          <div className="empty-book" style={{ textAlign: "center", padding: "28px 0" }}>
            <p style={{ fontSize: 21, fontWeight: 600, margin: "0 0 8px" }}>
              buku ni kosong
            </p>
            {identity.role === "anak" ? (
              <p className="muted">tanya mak satu lauk di atas</p>
            ) : (
              <p className="muted">bila anak tanya, soalannya muncul di sini</p>
            )}
          </div>
        ) : (
          <ul className="contents">
            {recipes.map((recipe) => (
              <li key={recipe.id}>
                <a
                  className="contents__row"
                  href={`/f/${code}/r/${recipe.id}`}
                  style={{ textDecoration: "none", display: "flex" }}
                >
                  <span className="contents__name">{recipe.title}</span>
                  <span className={`contents__status status--${recipe.status}`}>
                    <span className="status-dot" aria-hidden="true" />
                    {statusLabel(recipe)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
        {recipes.length > 0 ? (
          <p className="muted" style={{ textAlign: "right", marginTop: 8 }}>
            {recipes.filter((r) => r.status === "answered").length} dijawab · {waiting.length} menunggu
          </p>
        ) : null}
      </section>
    </main>
  );
}
