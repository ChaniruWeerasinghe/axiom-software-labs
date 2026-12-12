import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#161822",
          borderRadius: 38,
        }}
      >
        <svg width="136" height="136" viewBox="0 0 28 28" fill="none">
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
            stroke="#86EFAC"
            strokeWidth="1.1"
            strokeOpacity="0.75"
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
