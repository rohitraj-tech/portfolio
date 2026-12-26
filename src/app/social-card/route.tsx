import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { homeContent } from "@/content/home";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "center",
      width: "100%", height: "100%", padding: 100,
      background: "#101113", color: "#faf8f3",
    }}>
      <div style={{ fontSize: 40, color: "#ffb654" }}>{homeContent.role}</div>
      <div style={{ display: "flex", fontSize: 160, fontWeight: 700 }}>
        {siteConfig.title}<span style={{ color: "#ffb654" }}>.</span>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
