"use client";

import { Wordmark } from "./Wordmark";
import { ArrowLeftIcon } from "./Icons";

// sticky 3-zone top bar: back link · wordmark · role chip.
export function AppBar({
  code,
  back,
  nickname,
  role,
  onSwitchRole,
}: {
  code: string;
  back: boolean;
  nickname: string;
  role: "mak" | "anak";
  onSwitchRole: () => void;
}) {
  return (
    <header className="appbar">
      <div className="appbar__inner">
        {back ? (
          <a className="appbar__back" href={`/f/${code}`} aria-label="Kembali ke buku">
            <ArrowLeftIcon width={18} height={18} />
            Buku
          </a>
        ) : (
          <span style={{ width: 44 }} aria-hidden="true" />
        )}
        <div className="appbar__center">
          <Wordmark small />
        </div>
        <button
          type="button"
          className="appbar__role"
          onClick={onSwitchRole}
          title="Tukar peranan"
        >
          <span className="role-name">{nickname || (role === "mak" ? "Mak" : "Anak")}</span>
          <span aria-hidden="true">·</span> Tukar
        </button>
      </div>
    </header>
  );
}
