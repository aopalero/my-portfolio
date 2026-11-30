import { ImageResponse } from "next/og"
import { profileConfig } from "@/lib/profile-config"

export const alt = `${profileConfig.name} — ${profileConfig.role}`
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  const stack = profileConfig.techStack ?? ["React", "Next.js", "TypeScript", "PostgreSQL"]

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#090E17",
          color: "#F8FAFC",
          padding: "72px 80px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          border: "1px solid #1E293B",
        }}
      >
        {/* Top Row: Monogram & Status */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#0F172A",
              border: "1px solid #1E293B",
              color: "#22D3EE",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            AP
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "9999px",
              backgroundColor: "#064E3B",
              border: "1px solid #065F46",
              color: "#6EE7B7",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#34D399",
              }}
            />
            <span>Available for Opportunities</span>
          </div>
        </div>

        {/* Center: Name, Role & Bio */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#F8FAFC",
            }}
          >
            {profileConfig.name}
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 700,
              color: "#22D3EE",
            }}
          >
            {profileConfig.role}
          </div>
          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#94A3B8",
              maxWidth: "900px",
            }}
          >
            {profileConfig.bio}
          </div>
        </div>

        {/* Bottom: Core Tech Stack */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {stack.map((tech) => (
            <div
              key={tech}
              style={{
                padding: "10px 20px",
                borderRadius: "9999px",
                backgroundColor: "#0F172A",
                border: "1px solid #1E293B",
                color: "#E2E8F0",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              {tech}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
