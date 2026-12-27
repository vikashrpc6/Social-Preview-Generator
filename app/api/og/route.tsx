
import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";


export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const title =
    searchParams.get("title") || "Your Amazing Website";

  const description =
    searchParams.get("description") ||
    "Create beautiful social media previews dynamically.";

  const author = searchParams.get("author") || "Your Brand";

  const website = searchParams.get("website") || "yourwebsite.com";

  const color = searchParams.get("color") || "#6366f1";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "65px",
          background: `linear-gradient(135deg, #0f172a 0%, ${color} 140%)`,
          
          color: "white",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: color,
            opacity: 0.2,
            filter: "blur(80px)",
            right: -100,
            top: -100,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: 45,
              height: 45,
              background: color,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ✦
          </div>
          {author}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            maxWidth: "950px",
            gap: 25,
          }}
        >
          <div
            style={{
              fontSize: 66,
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-2px",
            }}
          >
            {title}
          </div>

          <div
            style={{
              fontSize: 27,
              color: "#cbd5e1",
              lineHeight: 1.5,
            }}
          >
            {description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            color: "#94a3b8",
          }}
        >
          <span>{website}</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
