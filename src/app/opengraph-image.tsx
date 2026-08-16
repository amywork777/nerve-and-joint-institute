import { ImageResponse } from "next/og";
import { fullAddress, locations } from "@/lib/locations";
import { physician, practice } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${practice.name} — nerve and joint care in Vacaville and Lincoln, California`;

/** Social share card. Generated at build time, so no external assets. */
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
          background: "linear-gradient(135deg, #0F2440 0%, #1B3A5C 100%)",
          color: "#ffffff",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#C8A951",
            }}
          >
            {physician.displayName}
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              marginTop: 20,
              lineHeight: 1.1,
            }}
          >
            {practice.name}
          </div>
          <div
            style={{
              fontSize: 38,
              marginTop: 24,
              color: "rgba(255,255,255,0.82)",
            }}
          >
            {practice.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "2px solid rgba(255,255,255,0.2)",
            paddingTop: 32,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {locations.map((location) => (
              <div
                key={location.slug}
                style={{ fontSize: 24, color: "rgba(255,255,255,0.75)" }}
              >
                {fullAddress(location)}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: "#C8A951" }}>
            {practice.phone}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
