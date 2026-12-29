import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Generated social/OG card (no binary asset needed). */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: "#f3efe6",
        color: "#171512",
        fontFamily: "Georgia, serif",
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
            fontSize: 38,
            color: "#655f53",
            marginTop: 20,
            fontFamily: "Helvetica, sans-serif",
          }}
        >
          {`${profile.role} — ${profile.location}`}
        </div>
      </div>
      <div style={{ display: "flex", height: 6, width: 220, backgroundColor: "#d93a0e" }} />
    </div>,
    size,
  );
}
