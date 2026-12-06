"use client";

import { useState } from "react";
import { saveIdentity, type Identity } from "@/lib/identity";

export function RoleGate({ onReady }: { onReady: (identity: Identity) => void }) {
  const [role, setRole] = useState<"mak" | "anak" | null>(null);
  const [nickname, setNickname] = useState("");
  const [error, setError] = useState("");

  function submit() {
    const name = nickname.trim();
    if (!name) {
      setError("isi nama panggilan");
      return;
    }
    const identity = { role: role ?? "anak", nickname: name };
    saveIdentity(identity);
    onReady(identity);
  }

  return (
    <div className="panel rise" style={{ maxWidth: 460, margin: "8px auto 0" }}>
      <p className="small-caps" style={{ margin: "0 0 10px" }}>buku resipi keluarga</p>
      <p style={{ fontSize: 21, fontWeight: 700, margin: "0 0 18px" }}>siapa tengok buku ni?</p>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <button
          type="button"
          className="btn btn--block rise-d1"
          style={{
            flex: "1 1 40%",
            borderColor: role === "mak" ? "var(--sambal)" : "var(--ink)",
            borderWidth: role === "mak" ? 2 : 1,
            fontWeight: role === "mak" ? 700 : 400,
          }}
          aria-pressed={role === "mak"}
          onClick={() => setRole("mak")}
        >
          saya mak
        </button>
        <button
          type="button"
          className="btn btn--block rise-d2"
          style={{
            flex: "1 1 40%",
            borderColor: role === "anak" ? "var(--sambal)" : "var(--ink)",
            borderWidth: role === "anak" ? 2 : 1,
            fontWeight: role === "anak" ? 700 : 400,
          }}
          aria-pressed={role === "anak"}
          onClick={() => setRole("anak")}
        >
          saya anak
        </button>
      </div>

      <label className="field" htmlFor="nickname">
        <span className="field__label">nama panggilan</span>
        <input
          id="nickname"
          className="field__input"
          value={nickname}
          onChange={(e) => {
            setNickname(e.target.value);
            setError("");
          }}
          placeholder={role === "mak" ? "mak ngah" : "adik"}
          maxLength={40}
          autoComplete="off"
        />
      </label>

      {error ? (
        <p className="error-note pop" style={{ marginTop: 0 }}>
          {error}
        </p>
      ) : null}

      <button
        type="button"
        className="btn btn--primary btn--block"
        onClick={submit}
        disabled={role === null}
      >
        masuk buku
      </button>
      {role === null ? (
        <p className="muted" style={{ margin: "8px 0 0", textAlign: "center" }}>
          pilih satu dulu
        </p>
      ) : null}
    </div>
  );
}
