const MAX_JSON_BYTES = 8 * 1024;

/** Parsed body, or null when it is missing, too large or not JSON. HTTP never delivers more than Content-Length. */
export async function readJson(request: Request) {
  const length = Number(request.headers.get("content-length") ?? Infinity);
  if (length > MAX_JSON_BYTES) return null;
  return request.json().catch(() => null);
}

export const DAILY_LIMIT = 20_000;
const DAY_MS = 86_400_000;
let day = 0;
let created = 0;

// ponytail: one counter for everyone, only so that anonymous requests cannot fill the disk.
// Add a per-visitor limit at the proxy when the site gets real traffic.
export function allowCreate(now = Date.now()) {
  const today = Math.floor(now / DAY_MS);
  if (today !== day) [day, created] = [today, 0];
  return ++created <= DAILY_LIMIT;
}

export const tooMany = () => Response.json({ error: "daily limit reached" }, { status: 429 });
