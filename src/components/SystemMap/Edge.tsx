"use client";

import { useMemo } from "react";
import { SystemEdge, NODE_MAP } from "@/data/systemMapData";
import { useMapStore } from "@/store/mapStore";

interface EdgeProps {
  edge: SystemEdge;
}

export default function Edge({ edge }: EdgeProps) {
  const fromNode = NODE_MAP[edge.from];
  const toNode = NODE_MAP[edge.to];
  const { hoveredNodeId, selectedNode, relatedNodeIds } = useMapStore();

  if (!fromNode || !toNode) return null;

  const isRelated =
    relatedNodeIds.has(edge.from) && relatedNodeIds.has(edge.to);
  const isHovered =
    hoveredNodeId === edge.from || hoveredNodeId === edge.to;
  const hasSelection = selectedNode !== null;

  const opacity = useMemo(() => {
    let baseIdle = edge.type === "primary" ? 0.35 : 0.18;
    let baseHover = 0.85;
    
    if (edge.strength === "strong") { baseIdle = 0.5; baseHover = 1; }
    if (edge.strength === "weak") { baseIdle = 0.1; baseHover = 0.4; }

    if (!hasSelection && !hoveredNodeId) return baseIdle;
    if (isRelated || isHovered) return baseHover;
    return 0.04;
  }, [hasSelection, hoveredNodeId, isRelated, isHovered, edge.type, edge.strength]);

  const strokeColor = useMemo(() => {
    if (isRelated || isHovered) return edge.type === "primary" ? "#00E5FF" : "#7A5CFF";
    return edge.type === "primary" ? "#00E5FF" : "#7A5CFF";
  }, [isRelated, isHovered, edge.type]);

  // Control points for curved bezier
  const dx = toNode.x - fromNode.x;
  const dy = toNode.y - fromNode.y;
  const mx = fromNode.x + dx * 0.5;
  const my = fromNode.y + dy * 0.5;
  const bend = edge.type === "secondary" ? 40 : 20;
  const cx = mx - dy * 0.15 + bend;
  const cy = my + dx * 0.15;

  const d = `M ${fromNode.x} ${fromNode.y} Q ${cx} ${cy} ${toNode.x} ${toNode.y}`;

  const strokeWidth = useMemo(() => {
    let base = edge.type === "primary" ? 1.5 : 1;
    if (edge.strength === "strong") base += 0.8;
    if (edge.strength === "weak") base -= 0.5;
    return base;
  }, [edge.strength, edge.type]);

  const isCoreEdge = edge.from === "core-natan" && selectedNode?.id === "core-natan";
  const strokeDash = edge.type === "secondary" ? "4 6" : isCoreEdge ? "8 12" : undefined;

  return (
    <g style={{ opacity, transition: "opacity 0.4s ease" }}>
      {/* Glow layer */}
      {(isRelated || isHovered) && (
        <path
          d={d}
          stroke={strokeColor}
          strokeWidth={strokeWidth * 4}
          fill="none"
          style={{ opacity: 0.15, filter: "blur(3px)" }}
        />
      )}
      {/* Main edge */}
      <path
        d={d}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={strokeDash}
        strokeLinecap="round"
      >
        {/* Subtle pulse animation */}
        {strokeDash && (
          <animate
            attributeName="stroke-dashoffset"
            values="0;-20"
            dur={isCoreEdge ? "1.5s" : "3s"}
            repeatCount="indefinite"
          />
        )}
      </path>
    </g>
  );
}
