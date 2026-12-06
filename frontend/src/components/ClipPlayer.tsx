"use client";

import { useEffect, useRef, useState } from "react";

// plays a saved clip through a signed url fetched on demand.
export function ClipPlayer({
  code,
  clipId,
  label,
}: {
  code: string;
  clipId: string;
  label: string;
}) {
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/clips/url?code=${encodeURIComponent(code)}&clip=${clipId}`);
        const data = await res.json();
        if (!alive) return;
        if (!res.ok) {
          setError(data.error ?? "tak dapat buka rakaman");
          setLoading(false);
          return;
        }
        setUrl(data.url);
        setLoading(false);
      } catch {
        if (alive) {
          setError("tiada sambungan");
          setLoading(false);
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, [code, clipId]);

  return (
    <div className="audio-row">
      <p className="small-caps" style={{ margin: "0 0 4px" }}>
        {label}
      </p>
      {loading ? <p className="muted pulse" style={{ margin: 0 }}>loading…</p> : null}
      {error ? <p className="error-note pop" style={{ margin: 0 }}>{error}</p> : null}
      {url ? (
        <audio controls preload="none" src={url} ref={audioRef} style={{ width: "100%" }}>
          <track kind="captions" />
        </audio>
      ) : null}
    </div>
  );
}
