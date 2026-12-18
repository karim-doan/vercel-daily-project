import { ImageResponse } from "next/og";
import { OG_IMAGE_SIZE, siteConfig } from "@/lib/site";

interface OgImageOptions {
  title: string;
  eyebrow?: string;
}

export function createOgImage({ title, eyebrow }: OgImageOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0a0a0a",
          color: "#ededed",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32 }}>
          <svg width="32" height="28" viewBox="0 0 76 65" fill="#ededed">
            <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
          </svg>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {eyebrow && (
            <div style={{ fontSize: 28, color: "#a1a1a1", textTransform: "uppercase" }}>
              {eyebrow}
            </div>
          )}
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>
            {title}
          </div>
        </div>
      </div>
    ),
    OG_IMAGE_SIZE,
  );
}
