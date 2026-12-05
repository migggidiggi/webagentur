import { ImageResponse } from "next/og";
import { site } from "@/config/site";
export const alt = "Dein Unternehmen verdient eine bessere Website.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#060607", color: "#f0f0ec" }}>
    <div style={{ display: "flex", fontSize: 30 }}>{`${site.name} · Webdesign Schweiz`}</div>
    <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.15, letterSpacing: -2 }}><span>Dein Unternehmen verdient</span><div style={{ display: "flex" }}><span>eine</span><span style={{ background: "#2457ff", margin: "0 20px", padding: "0 12px" }}>bessere</span><span>Website.</span></div></div>
    <div style={{ display: "flex", fontSize: 28, color: "#a2a4ac" }}>Neue Webseiten und Redesigns für Unternehmen</div></div>, size);
}
