import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "VA Launchpad — Train like a VA. Get hired like one."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #080B16 0%, #0E1424 50%, #121A2E 100%)",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "60px",
          position: "relative",
        }}
      >
        {/* Background glow orbs */}
        <div
          style={{
            position: "absolute",
            top: "80px",
            left: "120px",
            width: "320px",
            height: "320px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(31,59,235,0.25) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "80px",
            right: "120px",
            width: "280px",
            height: "280px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(79,70,229,0.2) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        {/* Logo row */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #2A46F0 0%, #1B33D6 100%)",
              boxShadow: "0 8px 24px rgba(31,59,235,0.5)",
            }}
          >
            <span style={{ fontSize: "26px" }}>🚀</span>
          </div>
          <span
            style={{
              fontSize: "28px",
              fontWeight: "800",
              color: "#E8EDFF",
              letterSpacing: "-0.02em",
            }}
          >
            VA Launchpad
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "64px",
            fontWeight: "900",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: "#F0F4FF",
            textAlign: "center",
            margin: "0 0 20px 0",
            maxWidth: "900px",
          }}
        >
          Train like a VA.{" "}
          <span
            style={{
              background: "linear-gradient(100deg, #4F6BFF 0%, #7C85FF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Get hired like one.
          </span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontSize: "22px",
            color: "#8A97C0",
            textAlign: "center",
            margin: "0 0 48px 0",
            maxWidth: "700px",
            lineHeight: 1.45,
          }}
        >
          Immersive client simulations that turn Filipino freelancers into job-ready Virtual Assistants — before they talk to a single client.
        </p>

        {/* Stats row */}
        <div style={{ display: "flex", gap: "40px", alignItems: "center" }}>
          {[
            { value: "12,400+", label: "VAs trained" },
            { value: "140+", label: "Missions" },
            { value: "73%", label: "Hired in 60 days" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "4px",
                padding: "16px 28px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(79,107,255,0.2)",
                borderRadius: "16px",
              }}
            >
              <span style={{ fontSize: "32px", fontWeight: "800", color: "#E8EDFF", letterSpacing: "-0.02em" }}>
                {stat.value}
              </span>
              <span style={{ fontSize: "14px", color: "#8A97C0", fontWeight: "600" }}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Flag */}
        <p style={{ position: "absolute", bottom: "32px", right: "60px", fontSize: "14px", color: "#3A4565" }}>
          🇵🇭 Made for Filipino freelancers
        </p>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
