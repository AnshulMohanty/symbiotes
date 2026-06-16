import { ImageResponse } from "next/og";

/**
 * Branded Open Graph image (1200×630), generated at build via next/og.
 * Black canvas + electric-lime accent — matches the brand tokens. Satori only
 * supports flex layouts + explicit styles, so this is intentionally simple.
 */

export const alt = "Symbiotes — Your Holistic MarTech Partners";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          backgroundColor: "#000000",
          color: "#ffffff",
        }}
      >
        {/* Wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: 36, fontWeight: 700 }}>
          <div style={{ width: 18, height: 18, borderRadius: 9999, backgroundColor: "#aaff03", display: "flex" }} />
          Symbiotes
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Your business has untapped potential.
          </div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em", color: "#aaff03" }}>
            We amplify it.
          </div>
        </div>

        {/* Footer line */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: 26, color: "#9ca3af" }}>
          <div style={{ width: 80, height: 3, backgroundColor: "#aaff03", display: "flex" }} />
          Your Holistic MarTech Partners
        </div>
      </div>
    ),
    { ...size },
  );
}
