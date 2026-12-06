"use client";

import { useEffect, useState } from "react";
import { loadIdentity, type Identity } from "@/lib/identity";
import { RoleGate } from "./RoleGate";
import { ClipRecorder } from "./ClipRecorder";
import { ClipPlayer } from "./ClipPlayer";
import { AppBar } from "./AppBar";
import { WorkflowStepper } from "./WorkflowStepper";
import { WhatsAppIcon, CopyIcon, BookIcon, CheckIcon } from "./Icons";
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
  const [copied, setCopied] = useState(false);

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
        <p className="muted center" style={{ padding: "40px 0" }}>
          Buka…
        </p>
      </main>
    );
  }

  if (identity === null) {
    return (
      <main className="page page--narrow" style={{ paddingTop: 24 }}>
        <div className="center" style={{ marginBottom: 4 }}>
          <p className="eyebrow" style={{ marginBottom: 8 }}>
            Anak nak belajar
          </p>
          <h2 className="dish-title rise" style={{ marginBottom: 20 }}>{recipe.title}</h2>
        </div>
        <RoleGate onReady={setIdentity} />
      </main>
    );
  }

  const isMak = identity.role === "mak";
  const origin = appUrl || (typeof window !== "undefined" ? window.location.origin : "");
  const link = `${origin}/f/${code}/r/${recipe.id}`;
  const shareMessage = `Anak nak belajar: ${recipe.title}. Jawab guna suara kat sini: ${link}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  const hasClips = savedClips.length > 0;
  // step 1: ditanya (always done here). step 2: suara mak (done when clips exist).
  const step: 1 | 2 = hasClips ? 2 : 1;
  const initial = (recipe.asked_by ?? "A").trim().charAt(0).toUpperCase();

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked — the share link is still visible via whatsapp
    }
  }

  return (
    <>
      <AppBar
        code={code}
        back
        nickname={identity.nickname}
        role={identity.role}
        onSwitchRole={switchRole}
      />
      <main className="page page--narrow">
        <div className="rise" style={{ paddingTop: 16 }}>
          <WorkflowStepper current={step} />
        </div>

        {/* the request — emotional anchor */}
        <section className="rise-d1" style={{ marginTop: 16 }}>
          <span className="pill pill--tint eyebrow" style={{ marginBottom: 10, display: "inline-flex" }}>
            Anak nak belajar
          </span>
          <h1 className="dish-title" style={{ margin: "8px 0 12px" }}>{recipe.title}</h1>
          {recipe.ask_note ? (
            <div className="quote-slip">
              <div className="quote-slip__head">
                <span className="avatar-chip" aria-hidden="true">{initial}</span>
                <span className="quote-slip__who">
                  {recipe.asked_by ?? "anak"} · {formatDistanceToNow(recipe.created_at)}
                </span>
              </div>
              <p className="quote-serif" style={{ margin: 0 }}>
                “{recipe.ask_note}”
              </p>
            </div>
          ) : recipe.asked_by ? (
            <p className="muted" style={{ margin: 0 }}>
              {recipe.asked_by} · {formatDistanceToNow(recipe.created_at)}
            </p>
          ) : null}
        </section>

        <div style={{ margin: "18px 0" }} />

        {isMak ? (
          <section aria-label="Rakam jawapan" className="rise-d2">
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
                    seconds: saved.seconds || null,
                    transcript: null,
                    status: "uploaded",
                    created_at: new Date().toISOString(),
                  },
                ]);
              }}
            />
          </section>
        ) : hasClips ? (
          null
        ) : (
          <section aria-label="Menunggu jawapan" className="note note--waiting rise-d2">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                width: "100%",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  background: "#fff",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--kunyit)",
                  flexShrink: 0,
                }}
                aria-hidden="true"
              >
                <BookIcon width={18} height={18} />
              </span>
              <strong style={{ fontSize: 16 }}>Menunggu suara Mak</strong>
            </div>
            <a
              className="btn btn--pandan btn--block"
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon width={18} height={18} /> Hantar ke WhatsApp Mak
            </a>
            <button
              type="button"
              className="btn btn--ghost btn--block"
              onClick={copyLink}
              style={{ marginTop: 6 }}
            >
              {copied ? <CheckIcon width={16} height={16} /> : <CopyIcon width={16} height={16} />}
              {copied ? "Disalin!" : "Salin pautan"}
            </button>
          </section>
        )}

        {/* unified suara mak card */}
        {hasClips ? (
          <section aria-labelledby="clips-heading" className="card rise-d2" style={{ marginTop: 8 }}>
            <h3 id="clips-heading" className="section-label" style={{ marginBottom: 4 }}>
              Suara Mak
            </h3>
            {savedClips.map((clip, i) => (
              <div key={clip.id}>
                {i > 0 ? <hr className="divider" style={{ margin: "6px 0" }} /> : null}
                <ClipPlayer
                  code={code}
                  clipId={clip.id}
                  label={`Klip ${i + 1}`}
                  fallbackSeconds={clip.seconds}
                />
              </div>
            ))}
            {isMak ? (
              <p className="muted" style={{ margin: "8px 0 0", fontSize: 13 }}>
                Setiap klip tersimpan. Boleh tambah lagi bila-bila masa.
              </p>
            ) : null}
          </section>
        ) : null}

        {/* grounded next-step affordance: kad resepi belum datang (slice 3) */}
        {hasClips && step === 2 ? (
          <div
            className="rise-d2"
            style={{
              marginTop: 14,
              padding: "12px 16px",
              borderRadius: 14,
              border: "1px dashed var(--rule)",
              color: "var(--ink-soft)",
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 13.5,
            }}
          >
            <BookIcon width={17} height={17} />
            <span>
              Kad resipi daripada suara Mak akan muncul di sini bila fungsi itu dibuka.
            </span>
          </div>
        ) : null}
      </main>
    </>
  );
}
