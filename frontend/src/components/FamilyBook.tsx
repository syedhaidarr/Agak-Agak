"use client";

import { useEffect, useState } from "react";
import { loadIdentity, type Identity } from "@/lib/identity";
import { RoleGate } from "./RoleGate";
import { AskForm } from "./AskForm";
import { Wordmark } from "./Wordmark";
import { AppBar } from "./AppBar";
import { ChevronRightIcon, MicIcon, CheckIcon } from "./Icons";
import type { RecipeWithClips } from "@/lib/queries";
import { formatDistanceToNow } from "@/lib/time";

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
        <p className="muted center" style={{ padding: "40px 0" }}>
          Buka buku…
        </p>
      </main>
    );
  }

  if (identity === null) {
    return (
      <main className="page page--narrow" style={{ paddingTop: 48 }}>
        <RoleGate onReady={setIdentity} />
      </main>
    );
  }

  const isMak = identity.role === "mak";
  const waiting = recipes.filter((r) => r.status === "asked");
  const answered = recipes.length - waiting.length;

  function switchRole() {
    window.localStorage.removeItem("agak-agak-identity-v1");
    setIdentity(null);
  }

  return (
    <>
      <AppBar
        code={code}
        back={false}
        nickname={identity.nickname}
        role={identity.role}
        onSwitchRole={switchRole}
      />
      <main className="page">
        {/* editorial header */}
        <div className="rise" style={{ padding: "18px 0 16px" }}>
          <p className="eyebrow" style={{ margin: "0 0 6px" }}>
            Buku Resepi Keluarga
          </p>
          <h2
            style={{
              fontFamily: "var(--font-display), Georgia, serif",
              fontWeight: 600,
              fontSize: "clamp(1.5rem, 5vw, 2rem)",
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            Suara Mak, resepi keluarga.
          </h2>
          <p className="muted" style={{ margin: "6px 0 0" }}>
            {recipes.length} resepi
            {waiting.length > 0 ? ` · ${waiting.length} menunggu Mak` : ""}
            {answered > 0 ? ` · ${answered} dah dijawab` : ""}
          </p>
        </div>

        {/* one primary action at the top */}
        {isMak && waiting.length > 0 ? (
          <section aria-labelledby="waiting-heading" className="rise-d1" style={{ marginBottom: 20 }}>
            <h3 id="waiting-heading" className="section-label">
              Menunggu Jawapan Mak
            </h3>
            <div style={{ display: "grid", gap: 10 }}>
              {waiting.map((recipe) => (
                <a
                  key={recipe.id}
                  className="recipe-card"
                  href={`/f/${code}/r/${recipe.id}`}
                >
                    <span className="choice__icon choice__icon--mak">
                    <MicIcon width={22} height={22} />
                  </span>
                  <span className="recipe-card__body">
                    <span className="recipe-card__title" style={{ display: "block" }}>
                      {recipe.title}
                    </span>
                    <span className="recipe-card__meta">
                      <span className="pill pill--waiting">Jawab sekarang</span>
                    </span>
                  </span>
                  <span className="recipe-card__chevron">
                    <ChevronRightIcon width={20} height={20} />
                  </span>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {!isMak ? (
          <section className="rise-d1" style={{ marginBottom: 24 }}>
            <AskForm
              code={code}
              nickname={identity.nickname}
              onCreated={(recipeId) => {
                // straight to the request screen; the share card is waiting there.
                window.location.href = `/f/${code}/r/${recipeId}`;
              }}
            />
          </section>
        ) : null}

        {/* recipe index cards */}
        <section aria-labelledby="contents-heading" className="rise-d2">
          <h3 id="contents-heading" className="section-label">
            Isi Buku
          </h3>
          {recipes.length === 0 ? (
            <div className="card center" style={{ padding: "28px 20px" }}>
              <p
                style={{
                  fontFamily: "var(--font-display), Georgia, serif",
                  fontSize: 20,
                  fontWeight: 600,
                  margin: "0 0 6px",
                }}
              >
                Buku ni kosong lagi.
              </p>
              {isMak ? (
                <p className="muted" style={{ margin: 0 }}>
                  Bila anak tanya, soalannya muncul di sini untuk Mak jawab.
                </p>
              ) : (
                <p className="muted" style={{ margin: 0 }}>
                  Tanya Mak satu lauk di atas — buku ini akan diisi.
                </p>
              )}
            </div>
          ) : (
            <div style={{ display: "grid", gap: 10 }}>
              {recipes.map((recipe) => {
                const clipCount = recipe.clips.filter((c) => c.status === "uploaded").length;
                return (
                  <a
                    key={recipe.id}
                    className="recipe-card"
                    href={`/f/${code}/r/${recipe.id}`}
                  >
                    <span className="recipe-card__body">
                      <span className="recipe-card__title" style={{ display: "block" }}>
                        {recipe.title}
                      </span>
                      <span className="recipe-card__meta">
                        {recipe.asked_by ? <span>{recipe.asked_by}</span> : null}
                        <span aria-hidden="true">·</span>
                        <span>{formatDistanceToNow(recipe.created_at)}</span>
                        {clipCount > 0 ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {clipCount} klip suara
                            </span>
                          </>
                        ) : null}
                        <span style={{ marginTop: 6, display: "inline-flex" }}>
                          {recipe.status === "answered" ? (
                            <span className="pill pill--answered">
                              <CheckIcon width={12} height={12} />
                              Mak dah jawab
                            </span>
                          ) : (
                            <span className="pill pill--waiting">
                              <span className="stepper__dot" style={{ background: "var(--kunyit)" }} aria-hidden="true" />
                              Menunggu Mak
                            </span>
                          )}
                        </span>
                      </span>
                    </span>
                    <span className="recipe-card__chevron">
                      <ChevronRightIcon width={20} height={20} />
                    </span>
                  </a>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
