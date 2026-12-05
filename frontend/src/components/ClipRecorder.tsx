"use client";

import { useEffect, useRef, useState } from "react";

const MAX_SECONDS = 120;

type Phase = "idle" | "recording" | "uploading" | "saved" | "error";

export interface SavedClip {
  clipId: string;
}

export function ClipRecorder({
  code,
  recipeId,
  onSaved,
}: {
  code: string;
  recipeId: string;
  onSaved: (clip: SavedClip) => void;
}) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (mediaRef.current && mediaRef.current.state === "recording") {
        mediaRef.current.stop();
      }
    };
  }, []);

  async function upload(blob: Blob, seconds: number) {
    setPhase("uploading");
    setError("");
    try {
      const ext = blob.type.includes("mp4") ? "m4a" : "webm";
      const res = await fetch(`/api/clips?code=${encodeURIComponent(code)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipe_id: recipeId, mime: blob.type || `audio/${ext}`, seconds }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Muat naik gagal.");
        setPhase("error");
        return;
      }

      // Upload straight to Supabase Storage (spec part 3): it does not pass
      // through Vercel, whose functions reject bodies over about 4.5 MB.
      const put = await fetch(data.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": blob.type || "application/octet-stream" },
        body: blob,
      });
      if (!put.ok) {
        setError(`Muat naik ke storan gagal (${put.status}).`);
        setPhase("error");
        return;
      }

      const done = await fetch(`/api/clips/played?code=${encodeURIComponent(code)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clip_id: data.clipId }),
      });
      if (!done.ok) {
        setError("Klip tersimpan tetapi statusnya tidak dikemas kini.");
        setPhase("error");
        return;
      }
      setPhase("saved");
      onSaved({ clipId: data.clipId });
    } catch {
      setError("Muat naik gagal. Semak sambungan internet dan cuba lagi.");
      setPhase("error");
    }
  }

  async function start() {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Pelayar ini tidak menyokong rakaman suara.");
      setPhase("error");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const candidates = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
      const mimeType =
        typeof MediaRecorder.isTypeSupported === "function"
          ? candidates.find((t) => MediaRecorder.isTypeSupported(t)) ?? ""
          : "";
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        if (blob.size === 0) {
          setError("Rakaman kosong. Cuba lagi.");
          setPhase("error");
          return;
        }
        void upload(blob, elapsedRef.current);
      };
      mediaRef.current = recorder;
      setElapsed(0);
      recorder.start(1000);
      setPhase("recording");
      timerRef.current = setInterval(() => {
        setElapsed((s) => {
          const next = s + 1;
          if (next >= MAX_SECONDS) {
            // Stop automatically at 120 seconds (spec part 2).
            stopRef.current?.();
          }
          return next;
        });
      }, 1000);
    } catch (err) {
      const name = (err as DOMException)?.name ?? "";
      if (name === "NotAllowedError" || name === "SecurityError" || name === "PermissionDeniedError") {
        setError(
          "Kebenaran mikrofon ditolak. Benarkan mikrofon dalam tetapan pelayar, atau muat naik nota suara sedia ada di bawah."
        );
      } else if (name === "NotFoundError") {
        setError("Tiada mikrofon dijumpai. Guna butang muat naik nota suara di bawah.");
      } else {
        setError(`Tidak dapat mula merakam (${name || "unknown"}). Cuba muat naik nota suara di bawah.`);
      }
      setPhase("error");
    }
  }

  // elapsed and stop are referenced from closures created before each other;
  // keep live refs so the auto-stop at 120 s always works.
  const elapsedRef = useRef(0);
  useEffect(() => {
    elapsedRef.current = elapsed;
  }, [elapsed]);
  const stopRef = useRef<(() => void) | null>(null);

  function stop() {
    if (timerRef.current) clearInterval(timerRef.current);
    mediaRef.current?.stop();
  }
  stopRef.current = stop;

  function pickFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    // ILMU reads the format from the file extension; keep a webm/m4a-shaped name.
    void upload(file, 0);
  }

  const minutes = String(Math.floor(elapsed / 60)).padStart(1, "0");
  const seconds = String(elapsed % 60).padStart(2, "0");

  return (
    <div className="panel" style={{ textAlign: "center" }}>
      <p className="small-caps" style={{ margin: "0 0 6px" }}>
        Jawab dengan suara
      </p>
      <p className="muted" style={{ margin: "0 0 16px" }}>
        Terang macam Mak terang dekat telefon. Klip pendek pun cukup — maksimum 2 minit.
      </p>

      {phase === "recording" ? (
        <div aria-live="polite">
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: 40,
              fontWeight: 700,
              margin: "0 0 12px",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {minutes}:{seconds}
          </p>
          <button type="button" className="btn btn--primary btn--block" onClick={stop}>
            Berhenti
          </button>
          <p className="muted" style={{ marginTop: 8, marginBottom: 0 }}>
            Rakaman berjalan. Telefon yang terkunci akan menghentikannya.
          </p>
        </div>
      ) : phase === "uploading" ? (
        <p aria-live="polite" style={{ margin: "16px 0", fontWeight: 700 }}>
          Sedang simpan rakaman…
        </p>
      ) : phase === "saved" ? (
        <p aria-live="polite" style={{ margin: "16px 0", fontWeight: 700, color: "var(--pandan)" }}>
          ✔ Rakaman tersimpan. Boleh dengar di bawah.
        </p>
      ) : (
        <button type="button" className="btn btn--primary btn--block" onClick={start} style={{ fontSize: 20, padding: "16px 24px" }}>
          <span aria-hidden="true">●</span> Rakam
        </button>
      )}

      {phase === "idle" || phase === "error" ? (
        <>
          <p className="muted" style={{ margin: "16px 0 8px" }}>atau</p>
          <button
            type="button"
            className="btn btn--quiet btn--block"
            onClick={() => fileRef.current?.click()}
          >
            Muat naik nota suara sedia ada
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="audio/*"
            onChange={pickFile}
            style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}
            aria-hidden="true"
            tabIndex={-1}
          />
        </>
      ) : null}

      {error ? (
        <p className="error-note" style={{ textAlign: "left", marginTop: 14 }}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
