"use client";

import { useMemo, useSyncExternalStore } from "react";

export type Profile = { name: string; phone: string; district: string; taluka?: string; age?: string; email?: string; token: string };

export const AGE_GROUPS = ["under-18", "18-25", "26-40", "41-60", "60+"] as const;

const KEY = "ag_profile";
const RESULTS = "ag_results";

export function getProfile(): Profile | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
}

export function saveProfile(p: Profile) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
    window.dispatchEvent(new Event("ag-profile"));
  } catch {
    /* storage unavailable: profile lasts for this page only */
  }
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener("ag-profile", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("ag-profile", cb);
  };
}
const readRaw = () => {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
};

/** The saved profile, read safely on the client (null during server render). */
export function useProfile(): Profile | null {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  return useMemo(() => {
    try {
      return raw ? (JSON.parse(raw) as Profile) : null;
    } catch {
      return null;
    }
  }, [raw]);
}

const noop = () => () => {};
/** A value computed only in the browser; `server` is used for the server render and hydration. */
export function useClientValue<T>(get: () => T, server: T): T {
  return useSyncExternalStore(noop, get, () => server);
}

export type LocalResult = { game: string; id: string; guess: number; score: number; at: string; synced?: boolean };

export function getResults(): LocalResult[] {
  try {
    return JSON.parse(localStorage.getItem(RESULTS) || "[]") as LocalResult[];
  } catch {
    return [];
  }
}

export function addResult(r: LocalResult) {
  try {
    const all = getResults().filter((x) => !(x.game === r.game && x.id === r.id));
    all.push(r);
    localStorage.setItem(RESULTS, JSON.stringify(all.slice(-100)));
  } catch {
    /* ignore */
  }
}

export function markSynced() {
  try {
    localStorage.setItem(RESULTS, JSON.stringify(getResults().map((r) => ({ ...r, synced: true }))));
  } catch {
    /* ignore */
  }
}

/** The referral code is the last 6 characters of the phone token: it never reveals the number. */
export function refCode(p: Profile) {
  return p.token.replace(/[^A-Za-z0-9]/g, "").slice(-6);
}

export async function submit(type: "register" | "pledge" | "guess" | "match" | "budget" | "bingo" | "passport" | "thennow" | "order", p: Profile, extra: Record<string, unknown> = {}) {
  const ref = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("ref") || undefined : undefined;
  const res = await fetch("/api/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, ...p, ref, ...extra }),
  });
  return res.ok;
}
