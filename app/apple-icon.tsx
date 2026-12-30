import { ImageResponse } from "next/og";
import { markSvg } from "@/lib/mark-svg";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const src = `data:image/svg+xml;base64,${Buffer.from(markSvg(150)).toString("base64")}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#360a26" }}>
      <img src={src} width={150} height={150} alt="" />
    </div>,
    size,
  );
}
