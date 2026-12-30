import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { markSvg } from "@/lib/mark-svg";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Karyantra: give your repeat work to a machine";

export default async function OgImage() {
  const font = await readFile(join(process.cwd(), "assets/AnekLatin-Bold.ttf"));
  const src = `data:image/svg+xml;base64,${Buffer.from(markSvg(760)).toString("base64")}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#360a26", color: "#fff", position: "relative", fontFamily: "Anek" }}>
      <img src={src} width={760} height={760} alt="" style={{ position: "absolute", right: -250, top: -65 }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: 760 }}>
        <div style={{ fontSize: 44 }}>Karyantra</div>
        <div style={{ fontSize: 82, lineHeight: 1.05, letterSpacing: -2 }}>Give your repeat work to a machine</div>
        <div style={{ fontSize: 32, color: "#f0c9dc" }}>Web development and business automation</div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Anek", data: font, weight: 700 }] },
  );
}
