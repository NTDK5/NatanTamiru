"use client";

import { useMemo } from "react";
import { ALL_NODES, EDGES } from "@/data/systemMapData";
import { useMapStore } from "@/store/mapStore";

const MINIMAP_WIDTH = 160;
const MINIMAP_HEIGHT = 100;
const PADDING = 16;

export default function MiniMap() {
  const { viewport, setViewport, selectedNode, relatedNodeIds } = useMapStore();

  // Compute bounds of all nodes
  const bounds = useMemo(() => {
    const xs = ALL_NODES.map((n) => n.x);
    const ys = ALL_NODES.map((n) => n.y);
    return {
      minX: Math.min(...xs),
      maxX: Math.max(...xs),
      minY: Math.min(...ys),
      maxY: Math.max(...ys),
    };
  }, []);

  const worldW = bounds.maxX - bounds.minX + PADDING * 2;
  const worldH = bounds.maxY - bounds.minY + PADDING * 2;

  const scaleX = (MINIMAP_WIDTH - 8) / worldW;
  const scaleY = (MINIMAP_HEIGHT - 8) / worldH;
  const mmScale = Math.min(scaleX, scaleY);

  const toMM = (wx: number, wy: number) => ({
    x: (wx - bounds.minX + PADDING) * mmScale + 4,
    y: (wy - bounds.minY + PADDING) * mmScale + 4,
  });

  // Viewport rect in minimap space
  const viewW = window.innerWidth / viewport.scale;
  const viewH = window.innerHeight / viewport.scale;
  const viewLeft = -viewport.x / viewport.scale;
  const viewTop = -viewport.y / viewport.scale;

  const vpRect = {
    x: (viewLeft - bounds.minX + PADDING) * mmScale + 4,
    y: (viewTop - bounds.minY + PADDING) * mmScale + 4,
    w: viewW * mmScale,
    h: viewH * mmScale,
  };

  const handleClickMinimap = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    // Convert click to world space
    const wx = (clickX - 4) / mmScale + bounds.minX - PADDING;
    const wy = (clickY - 4) / mmScale + bounds.minY - PADDING;
    setViewport({
      ...viewport,
      x: -(wx * viewport.scale) + window.innerWidth / 2,
      y: -(wy * viewport.scale) + window.innerHeight / 2,
    });
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        left: "24px",
        zIndex: 30,
        background: "rgba(13,14,23,0.92)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "6px",
        overflow: "hidden",
        backdropFilter: "blur(8px)",
      }}
    >
      {/* Label */}
      <div
        style={{
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "8px",
          letterSpacing: "0.18em",
          color: "rgba(255,255,255,0.25)",
          padding: "5px 8px 3px",
          borderBottom: "1px solid rgba(255,255,255,0.04)",
        }}
      >
        MINIMAP
      </div>

      <svg
        width={MINIMAP_WIDTH}
        height={MINIMAP_HEIGHT}
        style={{ display: "block", cursor: "crosshair" }}
        onClick={handleClickMinimap}
      >
        {/* Edges */}
        {EDGES.map((edge) => {
          const from = ALL_NODES.find((n) => n.id === edge.from);
          const to = ALL_NODES.find((n) => n.id === edge.to);
          if (!from || !to) return null;
          const f = toMM(from.x, from.y);
          const t = toMM(to.x, to.y);
          return (
            <line
              key={edge.id}
              x1={f.x}
              y1={f.y}
              x2={t.x}
              y2={t.y}
              stroke={edge.type === "primary" ? "#00E5FF" : "#7A5CFF"}
              strokeWidth={0.6}
              opacity={0.2}
            />
          );
        })}

        {/* Nodes */}
        {ALL_NODES.map((node) => {
          const pos = toMM(node.x, node.y);
          const r = node.level === 1 ? 4 : node.level === 2 ? 2.5 : 1.5;
          const isRelated = relatedNodeIds.has(node.id);
          const isSelected = selectedNode?.id === node.id;
          const color =
            isSelected
              ? "#00E5FF"
              : isRelated
              ? "#7A5CFF"
              : node.level === 1
              ? "#00E5FF"
              : "rgba(255,255,255,0.25)";
          return (
            <circle
              key={node.id}
              cx={pos.x}
              cy={pos.y}
              r={r}
              fill={color}
              opacity={isSelected || isRelated ? 1 : 0.5}
            />
          );
        })}

        {/* Viewport indicator */}
        <rect
          x={vpRect.x}
          y={vpRect.y}
          width={Math.max(vpRect.w, 8)}
          height={Math.max(vpRect.h, 8)}
          fill="rgba(255,255,255,0.03)"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth={0.8}
          rx={1}
        />
      </svg>
    </div>
  );
}
