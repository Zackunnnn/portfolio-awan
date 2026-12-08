import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090B",
          color: "#F4F4F5",
          padding: "64px",
          border: "1px solid rgba(244, 244, 245, 0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "20px",
            letterSpacing: "0.2em",
            color: "#A1A1AA",
          }}
        >
          <span>AWN / PORTFOLIO</span>
          <span style={{ color: "#F59E0B" }}>DES 2026</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "64px", fontWeight: 700, lineHeight: 1.08 }}>
            Muhammad Naufal Ammr Dzakwan
          </div>
          <div style={{ fontSize: "28px", color: "#A1A1AA" }}>
            AI Engineering Cohort · Web Developer · Universitas Ary Ginanjar
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(244, 244, 245, 0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#71717A",
          }}
        >
          <span>Tapos, Depok · Indonesia</span>
          <span style={{ color: "#F59E0B" }}>linkedin.com/in/ammrdzakwan</span>
        </div>
      </div>
    ),
    size
  );
}
