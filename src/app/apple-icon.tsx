import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#080808",
        border: "4px solid #C9A96E",
        borderRadius: "36px",
        color: "#E8D5AE",
        fontSize: "76px",
        fontWeight: 600,
        fontFamily: "Georgia, serif",
      }}
    >
      SP
    </div>,
    size,
  );
}
