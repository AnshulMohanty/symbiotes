import { ImageResponse } from "next/og";

/**
 * Favicon — generated branded icon: lime "S" on black, matching the wordmark.
 */

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
          color: "#aaff03",
          fontSize: 24,
          fontWeight: 700,
          borderRadius: 6,
        }}
      >
        S
      </div>
    ),
    { ...size },
  );
}
