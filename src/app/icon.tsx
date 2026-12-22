import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 32,
  height: 32,
};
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
          background: "#09090b",
          border: "1px solid rgba(200, 162, 88, 0.55)",
          borderRadius: 6,
          color: "#c8a258",
          fontSize: 15,
          fontFamily: "Georgia, serif",
          letterSpacing: "-0.02em",
        }}
      >
        ML
      </div>
    ),
    {
      ...size,
    }
  );
}
