import { ImageResponse } from "next/og";
import { getSiteSettings } from "@/lib/firebase/settings";

export const OG_IMAGE_SIZE = { width: 1200, height: 630 };

export async function renderBrandOgImage() {
  const company = await getSiteSettings();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "80px",
          backgroundColor: "#020617",
          backgroundImage:
            "linear-gradient(135deg, #020617 0%, #0f172a 60%, #1e293b 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "8px 20px",
            borderRadius: "999px",
            border: "1px solid rgba(249,115,22,0.4)",
            backgroundColor: "rgba(249,115,22,0.12)",
            color: "#fb923c",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {company.tagline}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 36,
            fontSize: 64,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.15,
            maxWidth: 980,
          }}
        >
          {company.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 30,
            color: "#cbd5e1",
            maxWidth: 900,
            lineHeight: 1.4,
          }}
        >
          Turnkey PEB &amp; Industrial Steel Solutions
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}
