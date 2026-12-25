import { ImageResponse } from "next/og";

export const alt =
  "Mohamed Abdalla — Web Systems, Online Stores & Booking Platforms";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        background:
          "radial-gradient(circle at top left, #083344 0%, #030712 52%, #020617 100%)",
        color: "#f8fafc",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
          <span style={{ color: "#ffffff" }}>Mohamed</span>
          <span style={{ color: "#22d3ee" }}>.Dev</span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 20px",
            borderRadius: 999,
            border: "1px solid rgba(34, 211, 238, 0.3)",
            background: "rgba(15, 23, 42, 0.8)",
            fontSize: 20,
            color: "#67e8f9",
          }}
        >
          Available for New Client Projects
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            maxWidth: 980,
          }}
        >
          Web Systems That Organize Operations &amp; Grow Real Sales.
        </div>
        <div
          style={{
            fontSize: 26,
            color: "#94a3b8",
            maxWidth: 880,
            lineHeight: 1.4,
          }}
        >
          Online stores, clinic &amp; appointment booking systems, private admin
          dashboards, and WhatsApp-ready client workflows.
        </div>
      </div>

      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        {[
          "Online Stores",
          "Booking Systems",
          "Admin Dashboards",
          "WhatsApp Workflows",
          "Bilingual AR / EN",
          "Fast & Mobile-First",
        ].map((item) => (
          <div
            key={item}
            style={{
              padding: "10px 18px",
              borderRadius: 999,
              background: "rgba(30, 41, 59, 0.85)",
              border: "1px solid rgba(148, 163, 184, 0.2)",
              fontSize: 20,
              color: "#e2e8f0",
            }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>,
    {
      ...size,
    },
  );
}
