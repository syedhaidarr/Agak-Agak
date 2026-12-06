"use client";

import { useEffect, useRef, useState } from "react";
import { MicIcon, StopIcon, UploadIcon, CheckIcon } from "./Icons";

const MAX_SECONDS = 120;

type Phase = "idle" | "recording" | "uploading" | "saved" | "error";

export interface SavedClip {
  clipId: string;
  seconds: number;
}

function clock(total: number): string {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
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

      // upload straight to supabase storage (spec part 3): it does not pass
      // through vercel, whose functions reject bodies over about 4.5 mb.
      const put = await fetch(data.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": blob.type || "application/octet-stream" },
        body: blob,
      });
      if (!put.ok) {
        setError(`Muat naik gagal (${put.status}). Cuba rakam semula.`);
        setPhase("error");
        return;
      }

      const done = await fetch(`/api/clips/played?code=${encodeURIComponent(code)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clip_id: data.clipId }),
      });
      if (!done.ok) {
        setError("Klip tersimpan, tapi statusnya tak dikemas kini.");
        setPhase("error");
        return;
      }
      setPhase("saved");
      onSaved({ clipId: data.clipId, seconds });
    } catch {
      setError("Tiada sambungan. Cuba rakam semula.");
      setPhase("error");
    }
  }

  async function start() {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Pelayar ini tak sokong rakaman suara — muat naik nota suara di bawah.");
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
            // stop automatically at 120 seconds (spec part 2).
            stopRef.current?.();
          }
          return next;
        });
      }, 1000);
    } catch (err) {
      const name = (err as DOMException)?.name ?? "";
      if (name === "NotAllowedError" || name === "SecurityError" || name === "PermissionDeniedError") {
        setError("Mikrofon ditolak — benarkan dalam tetapan pelayar, atau muat naik nota suara di bawah.");
      } else if (name === "NotFoundError") {
        setError("Tiada mikrofon — muat naik nota suara di bawah.");
      } else {
        setError("Tak dapat mula merakam — muat naik nota suara di bawah.");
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
    // ilmu reads the format from the file extension; keep a webm/m4a-shaped name.
    void upload(file, 0);
  }

  const remaining = Math.max(0, MAX_SECONDS - elapsed);

  return (
    <div className={`studio${phase === "recording" ? " studio--live" : ""} rise`}>
      {phase === "recording" ? (
        <div aria-live="polite">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <span className="live-dot" aria-hidden="true" />
            <span className="eyebrow" style={{ color: "var(--sambal-deep)" }}>Merakam</span>
          </div>
          <p className="timer">
            {clock(elapsed)} <small>/ {clock(MAX_SECONDS)}</small>
          </p>
          <div className="level-bars" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <span
                key={i}
                style={{
                  height: `${8 + ((i * 7) % 18)}px`,
                  animationDelay: `${i * 110}ms`,
                }}
              />
            ))}
          </div>
          <button type="button" className="btn btn--primary btn--hero btn--block" onClick={stop}>
            <StopIcon width={18} height={18} /> Berhenti &amp; Simpan
          </button>
          <p className="muted" style={{ margin: "10px 0 0" }}>
            {remaining > 0 ? `Berhenti sendiri dalam ${Math.ceil(remaining / 60)} minit` : "Berhenti…"}
            {" · "}telefon terkunci akan hentikan rakaman
          </p>
        </div>
      ) : phase === "uploading" ? (
        <div aria-live="polite" className="center" style={{ padding: "22px 0" }}>
          <span className="live-dot" style={{ display: "inline-block" }} aria-hidden="true" />
          <p style={{ fontWeight: 700, margin: "10px 0 0" }}>Menyimpan rakaman…</p>
        </div>
      ) : phase === "saved" ? (
        <div aria-live="polite">
          <p className="note note--saved pop" style={{ marginBottom: 14 }}>
            <CheckIcon width={18} height={18} />
            Disimpan! Boleh dengar di bawah.
          </p>
          <button type="button" className="btn btn--quiet btn--block" onClick={start}>
            <MicIcon width={18} height={18} /> Rakam klip lagi
          </button>
        </div>
      ) : (
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <strong style={{ fontSize: 16 }}>Jawab dengan suara</strong>
            <span className="muted" style={{ fontSize: 13, whiteSpace: "nowrap" }}>
              Maks 2 minit
            </span>
          </div>
          <button
            type="button"
            className="btn btn--primary btn--hero btn--block"
            onClick={start}
          >
            <MicIcon width={22} height={22} /> Rakam Suara
          </button>
        </div>
      )}

      {/* quiet secondary action — never competes with the record button */}
      {(phase === "idle" || phase === "error" || phase === "saved") && (
        <>
          <hr className="divider" style={{ margin: "14px 0 6px" }} />
          <button
            type="button"
            className="btn btn--ghost btn--block"
            onClick={() => fileRef.current?.click()}
          >
            <UploadIcon width={17} height={17} />
            Atau muat naik nota suara dari telefon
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
      )}

      {error ? (
        <p className="note note--error pop" style={{ marginTop: 12, padding: "10px 14px", fontSize: 14 }}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
