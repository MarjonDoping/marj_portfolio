import { readFile } from "node:fs/promises";

export const dynamic = "force-static";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// ImageResponse only supports inline styles.
export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/marj-creative-full.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F5F1E8",
          color: "#0A3A66",
          padding: "64px 72px",
        }}
      >
        <img src={logoSrc} alt="" width={440} height={93} />
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.02, letterSpacing: "-0.035em", maxWidth: 980 }}>
          Custom Web Design &amp; WordPress Services for Businesses
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#15598C", borderTop: "1px solid #E2DDD2", paddingTop: 24 }}>
          Web Designer &amp; WordPress Developer · Based in the Philippines
        </div>
      </div>
    ),
    size,
  );
}
