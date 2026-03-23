"use client";

const GRID_SIZE = 60;
const GRID_COLOR = "rgba(255,255,255,0.042)";

interface BackgroundGridProps {
  viewport: { x: number; y: number; scale: number };
}

export default function BackgroundGrid({ viewport }: BackgroundGridProps) {
  const gridOffset = {
    x: viewport.x % (GRID_SIZE * viewport.scale),
    y: viewport.y % (GRID_SIZE * viewport.scale),
  };

  const scaledGrid = GRID_SIZE * viewport.scale;

  return (
    <svg
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <defs>
        <pattern
          id="grid-pattern"
          x={gridOffset.x}
          y={gridOffset.y}
          width={scaledGrid}
          height={scaledGrid}
          patternUnits="userSpaceOnUse"
        >
          <path
            d={`M ${scaledGrid} 0 L 0 0 0 ${scaledGrid}`}
            fill="none"
            stroke={GRID_COLOR}
            strokeWidth="1"
          />
        </pattern>

        {/* Dot at intersections */}
        <pattern
          id="dot-pattern"
          x={gridOffset.x}
          y={gridOffset.y}
          width={scaledGrid}
          height={scaledGrid}
          patternUnits="userSpaceOnUse"
        >
          <circle cx="0" cy="0" r="1" fill="rgba(255,255,255,0.055)" />
        </pattern>

        {/* Top-left corner glow — cyan tinted */}
        <radialGradient id="corner-glow-tl" cx="0%" cy="0%" r="55%" gradientUnits="objectBoundingBox">
          <stop offset="0%"   stopColor="#00E5FF" stopOpacity="0.07" />
          <stop offset="55%"  stopColor="#00E5FF" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#00E5FF" stopOpacity="0"    />
        </radialGradient>

        {/* Bottom-right corner glow — purple tinted */}
        <radialGradient id="corner-glow-br" cx="100%" cy="100%" r="55%" gradientUnits="objectBoundingBox">
          <stop offset="0%"   stopColor="#7A5CFF" stopOpacity="0.07" />
          <stop offset="55%"  stopColor="#7A5CFF" stopOpacity="0.02" />
          <stop offset="100%" stopColor="#7A5CFF" stopOpacity="0"    />
        </radialGradient>
      </defs>

      {/* Grid lines */}
      <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      {/* Intersection dots */}
      <rect width="100%" height="100%" fill="url(#dot-pattern)" />

      {/* Corner glows — layered on top of grid, behind nodes */}
      <rect width="100%" height="100%" fill="url(#corner-glow-tl)" />
      <rect width="100%" height="100%" fill="url(#corner-glow-br)" />
    </svg>
  );
}
