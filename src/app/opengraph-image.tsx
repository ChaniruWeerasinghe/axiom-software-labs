import { ImageResponse } from "next/og";

export const alt =
  "Axiom Software Labs — Radically modern websites & custom software";
export const size = {
  width: 1200,
  height: 600,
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(145deg, #1E2534 0%, #161822 52%, #13221B 100%)",
          padding: "48px 110px",
          position: "relative",
        }}
      >
        {/* Subtle centered atmospheric halo */}
        <div
          style={{
            position: "absolute",
            width: 560,
            height: 260,
            borderRadius: "9999px",
            background: "rgba(52, 116, 85, 0.16)",
            filter: "blur(64px)",
          }}
        />

        {/* Exact Concentric Logo Mark + Wordmark centered in safe zone */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 24,
            position: "relative",
          }}
        >
          <svg width="78" height="78" viewBox="0 0 28 28" fill="none">
            <circle
              cx="14"
              cy="14"
              r="12"
              stroke="#FFFFFF"
              strokeWidth="1.25"
              strokeOpacity="0.88"
            />
            <circle
              cx="14"
              cy="14"
              r="7.5"
              stroke="#FFFFFF"
              strokeWidth="1.1"
              strokeOpacity="0.65"
            />
            <path
              d="M14 5.5L19.5 19.5H16.6L15.4 16.3H12.6L11.4 19.5H8.5L14 5.5ZM14 10.1L13.1 13.9H14.9L14 10.1Z"
              fill="#FFFFFF"
            />
          </svg>

          <span
            style={{
              color: "#FFFFFF",
              fontSize: 42,
              fontWeight: 600,
              letterSpacing: "0.2em",
              lineHeight: 1.1,
            }}
          >
            AXIOM SOFTWARE LABS
          </span>
        </div>

        {/* Centered Editorial Sub-Label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: 26,
            padding: "8px 20px",
            borderRadius: 9999,
            border: "1px solid rgba(134, 239, 172, 0.28)",
            background: "rgba(52, 116, 85, 0.22)",
            color: "#86EFAC",
            fontSize: 16,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
          }}
        >
          Radically Modern Websites · Colombo, Sri Lanka
        </div>
      </div>
    ),
    { ...size }
  );
}
