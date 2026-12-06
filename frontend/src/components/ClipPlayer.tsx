"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PlayIcon, PauseIcon } from "./Icons";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

// deterministic pseudo-waveform heights, stable per clip
function barHeights(seed: string, count: number): number[] {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    h = (h * 1103515245 + 12345) >>> 0;
    out.push(0.25 + ((h % 1000) / 1000) * 0.75);
  }
  return out;
}

// custom voice-note player: a hidden <audio> does the real work; the ui is
// play/pause button + scrubbable waveform + live time + speed toggle.
export function ClipPlayer({
  code,
  clipId,
  label,
  fallbackSeconds,
}: {
  code: string;
  clipId: string;
  label: string;
  fallbackSeconds?: number | null;
}) {
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState<number | null>(fallbackSeconds ?? null);
  const [rate, setRate] = useState<1 | 1.5>(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const waveRef = useRef<HTMLDivElement | null>(null);

  const BAR_COUNT = 36;
  const heights = useMemo(() => barHeights(clipId, BAR_COUNT), [clipId]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const res = await fetch(`/api/clips/url?code=${encodeURIComponent(code)}&clip=${clipId}`);
        const data = await res.json();
        if (!alive) return;
        if (!res.ok) {
          setError(data.error ?? "Tak dapat buka rakaman.");
          return;
        }
        setUrl(data.url);
      } catch {
        if (alive) setError("Tiada sambungan. Muat semula halaman.");
      }
    })();
    return () => {
      alive = false;
    };
  }, [code, clipId]);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.playbackRate = rate;
      void audio.play();
    } else {
      audio.pause();
    }
  }

  function onLoadedMetadata(e: React.SyntheticEvent<HTMLAudioElement>) {
    const audio = e.currentTarget;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      setDuration(audio.duration);
    }
  }

  function scrub(e: React.MouseEvent<HTMLDivElement>) {
    const audio = audioRef.current;
    const wave = waveRef.current;
    if (!audio || !wave || !duration) return;
    const rect = wave.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
    setTime(audio.currentTime);
  }

  function toggleRate() {
    const next = rate === 1 ? 1.5 : 1;
    setRate(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  }

  const effectiveDuration = duration ?? fallbackSeconds ?? null;
  const progress =
    playing || time > 0
      ? effectiveDuration
        ? Math.min(1, time / effectiveDuration)
        : 0
      : 0;

  return (
    <div className="player">
      {url ? (
        <audio
          ref={audioRef}
          src={url}
          preload="metadata"
          onLoadedMetadata={onLoadedMetadata}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setTime(0);
          }}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          style={{ display: "none" }}
        />
      ) : null}
      <button
        type="button"
        className="player__play"
        onClick={toggle}
        disabled={!url}
        aria-label={playing ? `Jeda ${label}` : `Main ${label}`}
      >
        {playing ? <PauseIcon width={18} height={18} /> : <PlayIcon width={18} height={18} />}
      </button>
      <div className="player__body">
        <div className="player__top">
          <span className="player__label">{label}</span>
          <span className="player__time">
            {formatTime(time)} / {formatTime(effectiveDuration ?? 0)}
          </span>
        </div>
        {error ? (
          <p className="note note--error" style={{ padding: "6px 10px", fontSize: 13 }}>
            {error}
          </p>
        ) : (
          <div
            className="wave"
            ref={waveRef}
            onClick={scrub}
            role="slider"
            tabIndex={0}
            aria-label={`Posisi ${label}`}
            aria-valuemin={0}
            aria-valuemax={Math.round(effectiveDuration ?? 0)}
            aria-valuenow={Math.round(time)}
            onKeyDown={(e) => {
              const audio = audioRef.current;
              if (!audio) return;
              if (e.key === "ArrowRight") audio.currentTime = Math.min(audio.currentTime + 5, effectiveDuration ?? 0);
              if (e.key === "ArrowLeft") audio.currentTime = Math.max(audio.currentTime - 5, 0);
              setTime(audio.currentTime);
            }}
          >
            {heights.map((h, i) => (
              <span
                key={i}
                className={`wave__bar${i / BAR_COUNT <= progress ? " wave__bar--played" : ""}`}
                style={{ height: `${Math.round(h * 24)}px` }}
              />
            ))}
          </div>
        )}
      </div>
      <button
        type="button"
        className="player__speed"
        onClick={toggleRate}
        aria-label="Kelajuan main"
      >
        {rate}x
      </button>
    </div>
  );
}
