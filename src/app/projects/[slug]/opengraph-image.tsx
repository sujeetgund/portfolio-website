import { ImageResponse } from "next/og";
import { projectsData } from "@/lib/data";

export const alt = "Project Case Study";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

function stripMarkdown(text: string): string {
  if (!text) return "";
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    return new ImageResponse(
      (
        <div
          style={{
            background: "#000000",
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ color: "#ffffff", fontSize: "48px", fontWeight: "bold" }}>
            Project Not Found
          </span>
        </div>
      ),
      { ...size }
    );
  }

  const cleanDescription = stripMarkdown(project.description);
  const floatingTags = (project.tech || []).slice(0, 3);

  return new ImageResponse(
    (
      <div
        style={{
          background: "#000000",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "56px 68px",
          justifyContent: "space-between",
          fontFamily: "sans-serif",
          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ambient Electric-Lime Glow */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            right: "-60px",
            width: "640px",
            height: "640px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(153,230,0,0.24) 0%, rgba(118,185,0,0.07) 45%, transparent 72%)",
            display: "flex",
          }}
        />

        {/* SVG Halftone Dot Matrix + Orbital Ellipse + Sparkle + Ticks */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1200 630"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          <defs>
            <pattern
              id="projOgHalftone"
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="3" cy="3" r="1.6" fill="#99e600" fillOpacity="0.22" />
            </pattern>
            <linearGradient id="projOgOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#99e600" stopOpacity="0.08" />
              <stop offset="50%" stopColor="#99e600" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#76b900" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Halftone Texture Field */}
          <rect x="460" y="0" width="740" height="630" fill="url(#projOgHalftone)" />

          {/* Sweeping Orbital Ellipse */}
          <ellipse
            cx="930"
            cy="295"
            rx="330"
            ry="138"
            transform="rotate(-12 930 295)"
            fill="none"
            stroke="url(#projOgOrbit)"
            strokeWidth="2"
          />

          {/* 4-Point Sparkle Star */}
          <path
            d="M845 72 C847 85 854 92 867 94 C854 96 847 103 845 116 C843 103 836 96 823 94 C836 92 843 85 845 72 Z"
            fill="#99e600"
          />

          {/* Motion Ticks */}
          <polygon points="1115,52 1126,48 1130,78 1122,81" fill="#99e600" />
          <polygon points="1136,56 1150,50 1143,82 1136,80" fill="#99e600" />
        </svg>

        {/* Floating 3D-Shaded Lime Spheres */}
        <div
          style={{
            position: "absolute",
            top: "120px",
            right: "110px",
            width: "36px",
            height: "36px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle at 30% 30%, #ecfccb 0%, #99e600 42%, #3f6212 100%)",
            boxShadow: "0 12px 24px rgba(0,0,0,0.65)",
            display: "flex",
            zIndex: 15,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "130px",
            right: "95px",
            width: "44px",
            height: "44px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle at 30% 30%, #ecfccb 0%, #99e600 42%, #3f6212 100%)",
            boxShadow: "0 14px 28px rgba(0,0,0,0.7)",
            display: "flex",
            zIndex: 15,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "105px",
            right: "58px",
            width: "22px",
            height: "22px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle at 30% 30%, #ecfccb 0%, #84cc16 45%, #365314 100%)",
            boxShadow: "0 10px 20px rgba(0,0,0,0.65)",
            display: "flex",
            zIndex: 15,
          }}
        />

        {/* Floating 3D Tech Stack Pills along Orbit */}
        {floatingTags[0] && (
          <div
            style={{
              position: "absolute",
              top: "172px",
              right: "205px",
              background:
                "linear-gradient(145deg, #d9f99d 0%, #99e600 48%, #4d7c0f 100%)",
              color: "#09090b",
              fontSize: "15px",
              fontWeight: 900,
              fontStyle: "italic",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid #ecfccb",
              boxShadow: "0 14px 28px rgba(0,0,0,0.75)",
              transform: "rotate(-6deg)",
              display: "flex",
              zIndex: 20,
            }}
          >
            {floatingTags[0].toUpperCase()}
          </div>
        )}
        {floatingTags[1] && (
          <div
            style={{
              position: "absolute",
              top: "272px",
              right: "72px",
              background:
                "linear-gradient(145deg, #d9f99d 0%, #99e600 48%, #4d7c0f 100%)",
              color: "#09090b",
              fontSize: "15px",
              fontWeight: 900,
              fontStyle: "italic",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid #ecfccb",
              boxShadow: "0 14px 28px rgba(0,0,0,0.75)",
              transform: "rotate(5deg)",
              display: "flex",
              zIndex: 20,
            }}
          >
            {floatingTags[1].toUpperCase()}
          </div>
        )}
        {floatingTags[2] && (
          <div
            style={{
              position: "absolute",
              bottom: "175px",
              right: "225px",
              background:
                "linear-gradient(145deg, #d9f99d 0%, #99e600 48%, #4d7c0f 100%)",
              color: "#09090b",
              fontSize: "15px",
              fontWeight: 900,
              fontStyle: "italic",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid #ecfccb",
              boxShadow: "0 14px 28px rgba(0,0,0,0.75)",
              transform: "rotate(-4deg)",
              display: "flex",
              zIndex: 20,
            }}
          >
            {floatingTags[2].toUpperCase()}
          </div>
        )}

        {/* Top Row: Category Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 18px",
              borderRadius: "9999px",
              background: "#0c0c0e",
              border: "1px solid #27272a",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                background: "#99e600",
                display: "flex",
              }}
            />
            <span
              style={{
                color: "#e4e4e7",
                fontSize: "15px",
                fontWeight: 700,
                letterSpacing: "1.5px",
              }}
            >
              PROJECT CASE STUDY
            </span>
          </div>
        </div>

        {/* Center Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            width: "760px",
            zIndex: 10,
          }}
        >
          <div
            style={{
              color: "#ffffff",
              fontSize: "84px",
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-2px",
              display: "flex",
            }}
          >
            {project.title}
          </div>

          {project.tagline && (
            <div style={{ display: "flex" }}>
              <div
                style={{
                  background: "#fafaf5",
                  color: "#09090b",
                  fontSize: "25px",
                  fontWeight: 900,
                  fontStyle: "italic",
                  padding: "6px 18px",
                  borderRadius: "4px",
                  transform: "skewX(-6deg)",
                  display: "flex",
                }}
              >
                {project.tagline}
              </div>
            </div>
          )}

          <div
            style={{
              color: "#d4d4d8",
              fontSize: "24px",
              lineHeight: 1.45,
              maxWidth: "700px",
              display: "flex",
            }}
          >
            {cleanDescription.length > 185
              ? `${cleanDescription.substring(0, 185)}...`
              : cleanDescription}
          </div>
        </div>

        {/* Bottom Row: L-Bracket Signature + Remaining Tech Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderTop: "2px solid #99e600",
              borderLeft: "2px solid #99e600",
              paddingTop: "8px",
              paddingLeft: "12px",
            }}
          >
            <span
              style={{
                color: "#ffffff",
                fontSize: "17px",
                fontWeight: 800,
                letterSpacing: "1px",
              }}
            >
              SUJEET GUND
            </span>
            <span style={{ color: "#52525b", fontSize: "17px" }}>|</span>
            <span
              style={{
                color: "#a1a1aa",
                fontSize: "17px",
                fontWeight: 600,
              }}
            >
              sujeetgund.in
            </span>
          </div>

          {project.tech && project.tech.length > 3 && (
            <div style={{ display: "flex", gap: "10px" }}>
              {project.tech.slice(3, 6).map((tech, i) => (
                <div
                  key={i}
                  style={{
                    padding: "8px 18px",
                    background: "#0c0c0e",
                    border: "1px solid #27272a",
                    color: "#e4e4e7",
                    fontSize: "16px",
                    fontWeight: 600,
                    borderRadius: "9999px",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {tech}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
