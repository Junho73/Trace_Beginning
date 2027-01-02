import { findUniversity } from "./catalog.ts";

const KEY = "trace:recent-universities";

/** Universities this browser searched for, newest first. */
export function recentUniversities() {
  try {
    const ids: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(ids) ? ids.flatMap((id) => findUniversity(id) ?? []).slice(0, 5) : [];
  } catch {
    return []; // storage is blocked or holds something else
  }
}

export function rememberUniversity(id: string) {
  const ids = [id, ...recentUniversities().map((u) => u.id).filter((other) => other !== id)].slice(0, 5);
  try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* recent searches are optional */ }
}

export function forgetUniversities() {
  try { localStorage.removeItem(KEY); } catch { /* nothing was stored */ }
}
