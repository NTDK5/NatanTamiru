"use client";

import dynamic from "next/dynamic";

// Dynamic import prevents SSR for canvas/SVG-heavy component
const SystemMap = dynamic(
  () => import("@/components/SystemMap/SystemMap"),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "#0A0A0F",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
        }}
      >
        {/* Loader animation */}
        <svg width="48" height="48" viewBox="0 0 48 48">
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="rgba(0,229,255,0.15)"
            strokeWidth="1"
          />
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="1.5"
            strokeDasharray="30 95"
            strokeLinecap="round"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 24 24"
              to="360 24 24"
              dur="1.2s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="24" cy="24" r="4" fill="#00E5FF" opacity="0.6" />
        </svg>
        <span
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "10px",
            letterSpacing: "0.25em",
            color: "rgba(0,229,255,0.5)",
          }}
        >
          INITIALIZING SYSTEM MAP
        </span>
      </div>
    ),
  }
);

export default function Home() {
  return <SystemMap />;
}
