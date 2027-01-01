const TIMEOUT_MS = 10_000;

/** Throws on a network error, a timeout or a non-2xx response. */
export async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
}

export async function isSubmitted(practiceId: string): Promise<boolean> {
  const res = await fetch(`/api/practices/${practiceId}`, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`status check: ${res.status}`);
  return (await res.json()).submitted;
}
