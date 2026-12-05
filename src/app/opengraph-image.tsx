import { ImageResponse } from "next/og";
import { getSeoConfig } from "@/config/seo";
import { portfolioData } from "@/data/portfolio";

export const alt = `${portfolioData.profile.name} — ${portfolioData.profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const seo = getSeoConfig();
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 68px",
        background: "#080808",
        color: "#F5F1E8",
        border: "1px solid #806638",
        fontFamily: "Georgia, serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "999px",
              border: "2px solid #C9A96E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 600,
              color: "#E8D5AE",
            }}
          >
            {portfolioData.profile.initials}
          </div>
          <span
            style={{
              fontSize: "20px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#E8D5AE",
              fontFamily: "sans-serif",
            }}
          >
            {seo.siteName}
          </span>
        </div>
        <div
          style={{
            width: "160px",
            height: "2px",
            background: "#C9A96E",
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            fontSize: "74px",
            lineHeight: 0.96,
            letterSpacing: "-0.03em",
            color: "#F5F1E8",
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          <span>{portfolioData.profile.heroHeadline.prefix}&nbsp;</span>
          <span style={{ color: "#E8D5AE", fontStyle: "italic" }}>
            {portfolioData.profile.heroHeadline.emphasis}&nbsp;
          </span>
          <span>{portfolioData.profile.heroHeadline.suffix}</span>
        </div>
        <div
          style={{
            fontSize: "26px",
            color: "#A3A3A3",
            fontFamily: "sans-serif",
          }}
        >
          {seo.professionalTitle}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid #806638",
          paddingTop: "24px",
          fontSize: "18px",
          color: "#C9A96E",
          fontFamily: "sans-serif",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
        }}
      >
        <span>Web Development · Creative UI · Interactive Experiences</span>
        <span>#080808 / #C9A96E</span>
      </div>
    </div>,
    size,
  );
}
