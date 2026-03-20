"use client";


const GRID_SIZE = 60;
const GRID_COLOR = "rgba(255,255,255,0.028)";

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
          <circle cx="0" cy="0" r="1" fill="rgba(255,255,255,0.04)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid-pattern)" />
      <rect width="100%" height="100%" fill="url(#dot-pattern)" />
    </svg>
  );
}
