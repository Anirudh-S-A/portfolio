/**
 * Résumé download configuration + graceful-download helper.
 *
 * The path is configurable via NEXT_PUBLIC_RESUME_PATH (public by design —
 * it names a public file, never a secret). Defaults to /resume.pdf.
 * `downloadResume` HEAD-checks first so a missing file surfaces a clear
 * error instead of a 404 download.
 */
export const RESUME_PATH: string = process.env.NEXT_PUBLIC_RESUME_PATH || "/resume.pdf";
export const RESUME_FILENAME = RESUME_PATH.split("/").pop() || "resume.pdf";

export type ResumeDownloadResult = { ok: true } | { ok: false; reason: string };

export async function downloadResume(
  fetchImpl: typeof fetch = fetch,
): Promise<ResumeDownloadResult> {
  try {
    const head = await fetchImpl(RESUME_PATH, { method: "HEAD" });
    if (!head.ok) {
      return { ok: false, reason: `Résumé file not found at ${RESUME_PATH} (${head.status}).` };
    }
  } catch {
    return { ok: false, reason: "The résumé couldn't be reached just now." };
  }

  const anchor = document.createElement("a");
  anchor.href = RESUME_PATH;
  anchor.download = RESUME_FILENAME;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  return { ok: true };
}
