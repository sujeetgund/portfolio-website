import fs from "fs";
import path from "path";
import { ImageResponse } from "next/og";
import { educationData, profileData } from "@/lib/data";

export const alt = "Sujeet Gund | Agentic AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function getPortraitDataUri(): string | null {
  try {
    const imgPath = path.join(process.cwd(), "public", "sujeetgund-portrait.png");
    const buffer = fs.readFileSync(imgPath);
    return `data:image/png;base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export default function Image() {
  const portraitSrc = getPortraitDataUri();
  const institution = educationData[0]?.institution || "";

  return new ImageResponse(
    (
      <div
        style={{
          background: "#000000",
          width: "100%",
          height: "100%",
          display: "flex",
          padding: "56px 64px",
          justifyContent: "space-between",
          alignItems: "center",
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
            width: "620px",
            height: "620px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(153,230,0,0.22) 0%, rgba(118,185,0,0.06) 45%, transparent 72%)",
            display: "flex",
          }}
        />

        {/* SVG Halftone Dot Matrix + Orbital Ring + Sparkle + Ticks */}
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
              id="ogHalftone"
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="3" cy="3" r="1.6" fill="#99e600" fillOpacity="0.22" />
            </pattern>
            <linearGradient id="ogOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#99e600" stopOpacity="0.08" />
              <stop offset="50%" stopColor="#99e600" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#76b900" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Right-half Halftone Field */}
          <rect x="580" y="0" width="620" height="630" fill="url(#ogHalftone)" />

          {/* Sweeping Orbital Ellipse */}
          <ellipse
            cx="840"
            cy="320"
            rx="380"
            ry="145"
            transform="rotate(-11 840 320)"
            fill="none"
            stroke="url(#ogOrbit)"
            strokeWidth="2"
          />

          {/* 4-Point Sparkle Star */}
          <path
            d="M785 68 C787 82 794 89 808 91 C794 93 787 100 785 114 C783 100 776 93 762 91 C776 89 783 82 785 68 Z"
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
            top: "145px",
            left: "695px",
            width: "34px",
            height: "34px",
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
            bottom: "62px",
            right: "110px",
            width: "42px",
            height: "42px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle at 30% 30%, #ecfccb 0%, #99e600 42%, #3f6212 100%)",
            boxShadow: "0 14px 28px rgba(0,0,0,0.7)",
            display: "flex",
            zIndex: 25,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "42px",
            right: "72px",
            width: "22px",
            height: "22px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle at 30% 30%, #ecfccb 0%, #84cc16 45%, #365314 100%)",
            boxShadow: "0 10px 20px rgba(0,0,0,0.65)",
            display: "flex",
            zIndex: 25,
          }}
        />

        {/* Floating 3D Halftone Pills on Orbit (Left/Center) */}
        <div
          style={{
            position: "absolute",
            top: "185px",
            left: "565px",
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
            transform: "rotate(-7deg)",
            display: "flex",
            zIndex: 20,
          }}
        >
          AGENTS
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "130px",
            left: "600px",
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
          RAG
        </div>

        {/* Left Content Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            width: "650px",
            zIndex: 10,
          }}
        >
          {/* Top Status Pill */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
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
                AVAILABLE FOR AI ROLES
              </span>
            </div>
          </div>

          {/* Middle Hero Typography */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                color: "#ffffff",
                fontSize: "84px",
                fontWeight: 900,
                lineHeight: 1.0,
                letterSpacing: "-2.5px",
                display: "flex",
              }}
            >
              {profileData.name}
            </div>

            {/* Tilted Cream Kinetic Highlight Strip + Institution from data.ts */}
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div
                style={{
                  background: "#fafaf5",
                  color: "#09090b",
                  fontSize: "30px",
                  fontWeight: 900,
                  fontStyle: "italic",
                  padding: "6px 18px",
                  borderRadius: "4px",
                  transform: "skewX(-6deg)",
                  display: "flex",
                }}
              >
                Agentic AI Engineer
              </div>
              {institution && (
                <span
                  style={{
                    color: "#a1a1aa",
                    fontSize: "22px",
                    fontWeight: 700,
                  }}
                >
                  {institution}
                </span>
              )}
            </div>

            <div
              style={{
                color: "#d4d4d8",
                fontSize: "24px",
                lineHeight: 1.45,
                maxWidth: "560px",
                display: "flex",
              }}
            >
              {profileData.subtitle}
            </div>
          </div>

          {/* Bottom Row: Domain Reticle */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              width: "100%",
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
          </div>
        </div>

        {/* Right Framed Portrait Column */}
        <div
          style={{
            display: "flex",
            position: "relative",
            width: "350px",
            height: "440px",
            zIndex: 10,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {portraitSrc && (
            <div
              style={{
                width: "330px",
                height: "420px",
                borderRadius: "4px",
                border: "2px solid #27272a",
                overflow: "hidden",
                display: "flex",
                background: "#09090b",
                boxShadow: "0 24px 48px rgba(0,0,0,0.8)",
              }}
            >
              <img
                src={portraitSrc}
                alt={profileData.name}
                width={330}
                height={420}
                style={{
                  objectFit: "cover",
                  objectPosition: "top",
                  width: "330px",
                  height: "420px",
                }}
              />
            </div>
          )}
        </div>

        {/* Floating 3D SYSTEMS Pill (rendered after portrait so it sits cleanly on top) */}
        <div
          style={{
            position: "absolute",
            bottom: "115px",
            right: "42px",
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
            transform: "rotate(-5deg)",
            display: "flex",
            zIndex: 30,
          }}
        >
          SYSTEMS
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
