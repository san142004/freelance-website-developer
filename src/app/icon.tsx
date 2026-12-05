import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#080808",
        border: "1.5px solid #C9A96E",
        borderRadius: "6px",
        color: "#E8D5AE",
        fontSize: "15px",
        fontWeight: 700,
        fontFamily: "Georgia, serif",
        letterSpacing: "-0.02em",
      }}
    >
      SP
    </div>,
    size,
  );
}
