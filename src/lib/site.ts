/**
 * Canonical site URL for SEO metadata (canonicals, sitemap, OG URLs).
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://your-domain.dev).
 * The localhost fallback keeps local builds valid; search engines should
 * never index a localhost build.
 */
export const SITE_URL: string = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
