/**
 * Server-side in-memory rate limiter (fixed window per key).
 *
 * NOTE: state lives in the server process, so on serverless platforms
 * each instance has its own bucket — good enough for form-spam friction,
 * not a distributed guarantee. Swap for a shared store if abuse appears.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, number[]>();

  function prune(key: string, now: number): number[] {
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length === 0) hits.delete(key);
    else hits.set(key, recent);
    return recent;
  }

  return {
    /** True when the key still has budget. Does not consume it. */
    hasBudget(key: string): boolean {
      return prune(key, Date.now()).length < limit;
    },
    /** Record a hit; returns remaining budget after this hit. */
    consume(key: string): number {
      const now = Date.now();
      const recent = prune(key, now);
      recent.push(now);
      hits.set(key, recent);
      return Math.max(0, limit - recent.length);
    },
  };
}
