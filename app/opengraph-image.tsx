import { ImageResponse } from "next/og";

import { profile } from "@/lib/data";

export const runtime = "edge";
export const alt = `${profile.name} \u2014 ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px",
        background: "#0a0a0a",
        color: "#fafafa",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 28,
          color: "#a1a1aa",
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 12,
            border: "1px solid #27272a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
            fontWeight: 600,
            color: "#fafafa",
          }}
        >
          {profile.initials}
        </div>
        <span>Portfolio</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontSize: 92, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>
          {profile.name}
        </div>
        <div style={{ fontSize: 36, color: "#a1a1aa" }}>{profile.title}</div>
      </div>
      <div style={{ fontSize: 24, color: "#71717a" }}>{profile.school}</div>
    </div>,
    { ...size },
  );
}
