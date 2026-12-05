"use client";

import type { Role } from "./types";

// Who is who, without login (spec part 1). Kept in the browser.
const KEY = "agak-agak-identity-v1";

export interface Identity {
  role: Role;
  nickname: string;
}

export function loadIdentity(): Identity | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Identity;
    if (parsed.role === "mak" || parsed.role === "anak") {
      return { role: parsed.role, nickname: parsed.nickname ?? "" };
    }
  } catch {
    // fall through
  }
  return null;
}

export function saveIdentity(identity: Identity) {
  window.localStorage.setItem(KEY, JSON.stringify(identity));
}

export function roleLabel(role: Role): string {
  return role === "mak" ? "Mak" : "anak";
}
