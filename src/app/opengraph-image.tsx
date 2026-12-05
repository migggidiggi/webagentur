import { ImageResponse } from "next/og";
import { site } from "@/config/site";
export const dynamic = "force-static";
export const alt = "Digital. Aber aussergewöhnlich.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#080808", color: "#f2f0eb" }}>
    <div style={{ display: "flex", fontSize: 30 }}>{`${site.name} · Webdesign Schweiz`}</div>
    <div style={{ display: "flex", flexDirection: "column", fontSize: 96, lineHeight: 1.05, letterSpacing: -4 }}><span>Digital. Aber</span><span style={{ color: "#c8c9ce" }}>aussergewöhnlich.</span></div>
    <div style={{ display: "flex", fontSize: 28, color: "#a2a4ac" }}>Neue Webseiten und Redesigns für Unternehmen</div></div>, size);
}
