"use client";

import { useState } from "react";
import { saveIdentity, type Identity } from "@/lib/identity";
import { Wordmark } from "./Wordmark";
import { MicIcon, HeartIcon } from "./Icons";

export function RoleGate({ onReady }: { onReady: (identity: Identity) => void }) {
  const [role, setRole] = useState<"mak" | "anak" | null>(null);
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState("");

  function submit() {
    const name = nickname.trim();
    if (!name) {
      setError("Isi nama panggilan dulu.");
      return;
    }
    const identity = { role: role ?? "anak", nickname: name };
    saveIdentity(identity);
    onReady(identity);
  }

  return (
    <div className="card rise" style={{ maxWidth: 440, margin: "0 auto" }}>
      <div className="center" style={{ marginBottom: 18 }}>
        <Wordmark />
        <p className="muted" style={{ margin: "8px 0 0" }}>
          Buku resepi suara keluarga anda.
        </p>
      </div>

      <div style={{ display: "grid", gap: 10 }}>
        <button
          type="button"
          className="choice rise-d1"
          aria-pressed={role === "mak"}
          onClick={() => setRole("mak")}
        >
          <span className="choice__icon choice__icon--mak">
            <MicIcon width={22} height={22} />
          </span>
          <span>
            <span className="choice__title">Saya Mak</span>
            <span className="choice__sub" style={{ display: "block" }}>
              Jawab soalan anak guna suara
            </span>
          </span>
        </button>
        <button
          type="button"
          className="choice rise-d2"
          aria-pressed={role === "anak"}
          onClick={() => setRole("anak")}
        >
          <span className="choice__icon choice__icon--anak">
            <HeartIcon width={22} height={22} />
          </span>
          <span>
            <span className="choice__title">Saya Anak</span>
            <span className="choice__sub" style={{ display: "block" }}>
              Tanya resepi & simpan suara Mak
            </span>
          </span>
        </button>
      </div>

      {role !== null ? (
        <div className="pop" style={{ marginTop: 16 }}>
          <label className="field" htmlFor="nickname" style={{ marginBottom: 10 }}>
            <span className="field__label">Nama panggilan</span>
            <input
              id="nickname"
              className="field__input"
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                setError("");
              }}
              placeholder={role === "mak" ? "cth: Mak Ngah" : "cth: Adik"}
              maxLength={40}
              autoComplete="off"
              autoFocus
            />
          </label>
          <button
            type="button"
            className="btn btn--primary btn--block"
            onClick={submit}
          >
            Masuk Buku
          </button>
        </div>
      ) : (
        <p className="muted center" style={{ margin: "14px 0 0" }}>
          Pilih satu untuk masuk.
        </p>
      )}

      {error ? (
        <p className="note note--error pop" style={{ marginTop: 12, padding: "10px 14px" }}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
