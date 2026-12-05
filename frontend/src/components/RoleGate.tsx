"use client";

import { useState } from "react";
import { saveIdentity, type Identity } from "@/lib/identity";

export function RoleGate({ onReady }: { onReady: (identity: Identity) => void }) {
  const [role, setRole] = useState<"mak" | "anak" | null>(null);
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState("");

  function choose(next: "mak" | "anak") {
    setRole(next);
  }

  function submit() {
    const name = nickname.trim();
    if (!name) {
      setError("Isi nama panggilan dulu ya.");
      return;
    }
    const identity = { role: role ?? "anak", nickname: name };
    saveIdentity(identity);
    onReady(identity);
  }

  return (
    <div className="panel" style={{ maxWidth: 460, margin: "8px auto 0" }}>
      <p className="small-caps" style={{ margin: "0 0 10px" }}>
        Buku resipi keluarga
      </p>
      <p style={{ fontFamily: "var(--font-serif)", fontSize: 20, margin: "0 0 18px" }}>
        Siapa tengok buku ni?
      </p>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button
          type="button"
          className="btn btn--block"
          style={{
            flex: "1 1 40%",
            borderColor: role === "mak" ? "var(--sambal)" : "var(--ink)",
            borderWidth: role === "mak" ? 2 : 1,
            fontWeight: role === "mak" ? 700 : 400,
          }}
          aria-pressed={role === "mak"}
          onClick={() => choose("mak")}
        >
          Saya Mak
        </button>
        <button
          type="button"
          className="btn btn--block"
          style={{
            flex: "1 1 40%",
            borderColor: role === "anak" ? "var(--sambal)" : "var(--ink)",
            borderWidth: role === "anak" ? 2 : 1,
            fontWeight: role === "anak" ? 700 : 400,
          }}
          aria-pressed={role === "anak"}
          onClick={() => choose("anak")}
        >
          Saya anak
        </button>
      </div>

      <label className="field" htmlFor="nickname">
        <span className="field__label">Nama panggilan</span>
        <input
          id="nickname"
          className="field__input"
          value={nickname}
          onChange={(e) => {
            setNickname(e.target.value);
            setError("");
          }}
          placeholder={role === "mak" ? "contoh: Mak Ngah" : "contoh: Adik"}
          maxLength={40}
          autoComplete="off"
        />
      </label>

      {error ? (
        <p className="error-note" style={{ marginTop: 0 }}>
          {error}
        </p>
      ) : null}

      <button
        type="button"
        className="btn btn--primary btn--block"
        onClick={submit}
        disabled={role === null}
      >
        Masuk buku
      </button>
      {role === null ? (
        <p className="muted" style={{ margin: "8px 0 0", textAlign: "center" }}>
          Pilih dulu: Saya Mak atau Saya anak.
        </p>
      ) : null}
    </div>
  );
}
