/**
 * Deterministic scrollspy math (pure, unit-tested).
 * The active section is the LAST section whose top has passed the
 * threshold line (35% of viewport height). Unlike IntersectionObserver
 * entry batching — where stale entries from mid-animation can win —
 * this is evaluated fresh from geometry on every scroll frame, so the
 * resting position after a click always resolves to the clicked section.
 */
export function activeSectionIndex(tops: number[], thresholdY: number): number {
  let active = -1;
  tops.forEach((top, index) => {
    if (top <= thresholdY) active = index;
  });
  return active;
}
