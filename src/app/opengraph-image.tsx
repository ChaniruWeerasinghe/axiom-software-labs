import { ImageResponse } from "next/og";

export const alt = "Axiom Software Labs";
export const size = {
  width: 1200,
  height: 1200,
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(145deg, #1E2534 0%, #161822 52%, #13221B 100%)",
          position: "relative",
        }}
      >
        {/* Subtle centered atmospheric halo */}
        <div
          style={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "9999px",
            background: "rgba(52, 116, 85, 0.16)",
            filter: "blur(64px)",
          }}
        />

        {/* Centered High-Resolution Concentric Logo Mark Only */}
        <svg width="440" height="440" viewBox="0 0 28 28" fill="none">
          <circle
            cx="14"
            cy="14"
            r="12"
            stroke="#FFFFFF"
            strokeWidth="1.25"
            strokeOpacity="0.9"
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
      </div>
    ),
    { ...size }
  );
}
