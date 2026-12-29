import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated social/OG card: typographic left, portrait photo right (when present). */
export default async function OpenGraphImage() {
  let photoSrc: string | null = null;
  try {
    const bytes = await readFile(
      path.join(process.cwd(), "public", profile.photo.replace(/^\//, "")),
    );
    photoSrc = `data:image/jpeg;base64,${bytes.toString("base64")}`;
  } catch {
    photoSrc = null;
  }

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: "#f3efe6",
        color: "#171512",
        fontFamily: "Georgia, serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          flex: photoSrc ? 1.15 : 1,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 4,
            color: "#a82a07",
            textTransform: "uppercase",
          }}
        >
          Portfolio · Index of work and notes
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, lineHeight: 1.02, fontWeight: 500 }}>{profile.name}</div>
          <div
            style={{
              fontSize: 36,
              color: "#655f53",
              marginTop: 20,
              fontFamily: "Helvetica, sans-serif",
            }}
          >
            {`${profile.role} — ${profile.location}`}
          </div>
        </div>
        <div style={{ display: "flex", height: 6, width: 220, backgroundColor: "#d93a0e" }} />
      </div>
      {photoSrc ? (
        <div style={{ width: 460, height: "100%", display: "flex", overflow: "hidden" }}>
          {/* Satori <img>: object-fit crop with the face focal point. */}
          <img
            src={photoSrc}
            alt=""
            width={460}
            height={630}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "72% 38%" }}
          />
        </div>
      ) : null}
    </div>,
    size,
  );
}
