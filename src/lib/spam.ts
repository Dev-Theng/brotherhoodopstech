/** Minimum time a person needs to fill in a form. */
export const MIN_FILL_MS = 2500;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;

/** Honeypot field must be empty and the form must not be submitted instantly. */
export function looksLikeBot(body: Record<string, unknown>): boolean {
  if (typeof body.website === "string" && body.website !== "") return true;
  return typeof body.elapsed !== "number" || body.elapsed < MIN_FILL_MS;
}

// In-memory: each serverless instance counts separately. For strict limits,
// move this to a shared store (e.g. Upstash Redis) or use Vercel Firewall.
const hits = new Map<string, number[]>();

export function rateLimited(key: string, now = Date.now()): boolean {
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(key, recent);
    return true;
  }
  hits.set(key, [...recent, now]);
  return false;
}
