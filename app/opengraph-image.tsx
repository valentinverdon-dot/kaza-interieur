import { ImageResponse } from "next/og";

export const alt =
  "Kaza Intérieur — rénovation et aménagement intérieur au Pays basque";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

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
          background: "#ffffff",
          color: "#262626",
          padding: "72px 82px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 54,
            fontWeight: 800,
            letterSpacing: "0.04em",
          }}
        >
          kaza. intérieur
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              maxWidth: 950,
              fontSize: 58,
              lineHeight: 1.08,
              fontWeight: 750,
            }}
          >
            Rénovation et aménagement intérieur
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 32,
              fontSize: 30,
              color: "#a94722",
              fontWeight: 650,
            }}
          >
            Anglet · Biarritz · Bayonne
          </div>
        </div>
      </div>
    ),
    size
  );
}
