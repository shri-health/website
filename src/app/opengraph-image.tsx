import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}: home health care for older adults`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Needed for the static GitHub Pages export.
export const dynamic = "force-static";

const emblem = `data:image/png;base64,${await readFile(join(process.cwd(), "public/brand/emblem.png"), "base64")}`;

/** Social share image, generated at build time. */
export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0f4c49", color: "white", padding: 72, alignItems: "center", gap: 64 }}>
        <div style={{ display: "flex", width: 300, height: 300, borderRadius: 300, background: "#ffffff", alignItems: "center", justifyContent: "center" }}>
          <img src={emblem} width={240} height={240} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 34, color: "#dcc08a" }}>{site.name}</div>
          <div style={{ fontSize: 64, lineHeight: 1.1, marginTop: 16, fontWeight: 700 }}>Health care that comes home to you</div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#dceae7" }}>Nurse visits every 10 days. Doctor-reviewed reports. A screenless band that looks out for you.</div>
        </div>
      </div>
    ),
    size,
  );
}
