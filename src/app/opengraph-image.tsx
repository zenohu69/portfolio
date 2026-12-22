import { ImageResponse } from "next/og";
import { editorProfile } from "@/data/portfolio";

export const dynamic = "force-static";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";
export const alt = `${editorProfile.name} — ${editorProfile.title}`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(200, 162, 88, 0.14) 0%, #09090b 65%)",
          backgroundColor: "#09090b",
          color: "#f4f1ea",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#c8a258",
            fontFamily: "sans-serif",
          }}
        >
          <span>{editorProfile.name}</span>
          <span style={{ color: "#9a968e" }}>{editorProfile.title}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 66,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              maxWidth: 960,
            }}
          >
            {editorProfile.positioningHeadline}
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              color: "#9a968e",
              maxWidth: 820,
              fontFamily: "sans-serif",
            }}
          >
            {editorProfile.positioningLead}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 241, 234, 0.12)",
            paddingTop: 24,
            fontSize: 18,
            color: "#9a968e",
            fontFamily: "sans-serif",
          }}
        >
          <span>Narrative · Documentary · Commercial · Music Film</span>
          <span style={{ color: "#c8a258" }}>{editorProfile.availability}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
