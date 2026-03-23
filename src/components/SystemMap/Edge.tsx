"use client";

import { useMemo } from "react";
import { SystemEdge, NODE_MAP, CATEGORY_COLORS } from "@/data/systemMapData";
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
  const isSelected =
    selectedNode?.id === edge.from || selectedNode?.id === edge.to;
  const hasSelection = selectedNode !== null;

  const opacity = useMemo(() => {
    let baseIdle = edge.type === "primary" ? 0.22 : 0.12;
    let baseHover = 0.78;
    let baseFocus = 1.0;

    if (edge.strength === "strong") { baseIdle = 0.32; baseHover = 0.88; baseFocus = 1.0; }
    if (edge.strength === "weak") { baseIdle = 0.08; baseHover = 0.5; baseFocus = 0.8; }

    if (!hasSelection && !hoveredNodeId) return baseIdle;
    if (isSelected) return baseFocus;
    if (isRelated || isHovered) return baseHover;
    return 0.03;
  }, [hasSelection, hoveredNodeId, isRelated, isHovered, isSelected, edge.type, edge.strength]);

  const getBaseColorForNode = (node: typeof fromNode) => {
    if (node.category) return CATEGORY_COLORS[node.category];
    if (node.level === 1 || node.type === "core") return "#7A5CFF"; // Purple for Core
    if (node.level === 2) return "#00E5FF"; // Cyan for Subsystems
    return "#555577"; // Grey for Engineering Nodes
  };

  const fromColor = getBaseColorForNode(fromNode);
  const toColor = getBaseColorForNode(toNode);
  const strokeColor = toColor;

  // Quadratic bezier control points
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
    if (isSelected) base += 1.0;
    else if (isHovered || isRelated) base += 0.5;
    return Math.max(0.3, base);
  }, [edge.strength, edge.type, isSelected, isHovered, isRelated]);

  const isCoreEdge = edge.from === "core-natan" && selectedNode?.id === "core-natan";
  const strokeDash = edge.type === "secondary" ? "4 6" : isCoreEdge ? "8 12" : undefined;

  // Unique gradient id per edge
  const gradId = `eg-${edge.id}`;

  // Gradient orientation in SVG userSpaceOnUse
  const gradientOpacityStart = isSelected ? 0.9 : (isRelated || isHovered) ? 0.7 : 0.5;
  const gradientOpacityMid = isSelected ? 0.55 : (isRelated || isHovered) ? 0.35 : 0.2;

  return (
    <g style={{ opacity, transition: "opacity 0.35s ease" }}>
      <defs>
        <linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          x1={fromNode.x}
          y1={fromNode.y}
          x2={toNode.x}
          y2={toNode.y}
        >
          <stop offset="0%" stopColor={fromColor} stopOpacity={gradientOpacityStart} />
          <stop offset="50%" stopColor={toColor} stopOpacity={gradientOpacityMid} />
          <stop offset="100%" stopColor={toColor} stopOpacity={gradientOpacityStart} />
        </linearGradient>
      </defs>

      {/* Wide ambient glow — always present at low opacity */}
      <path
        d={d}
        stroke={strokeColor}
        strokeWidth={strokeWidth * 5}
        fill="none"
        style={{
          opacity: isSelected ? 0.1 : (isRelated || isHovered) ? 0.08 : 0.03,
          filter: "blur(5px)",
          transition: "opacity 0.35s ease",
        }}
      />

      {/* Focused glow layer (hover / selected) */}
      {(isRelated || isHovered || isSelected) && (
        <path
          d={d}
          stroke={strokeColor}
          strokeWidth={strokeWidth * 3}
          fill="none"
          style={{ opacity: 0.2, filter: "blur(2.5px)" }}
        />
      )}

      {/* Main gradient edge */}
      <path
        d={d}
        stroke={`url(#${gradId})`}
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={strokeDash}
        strokeLinecap="round"
        style={{ transition: "stroke-width 0.25s ease" }}
      >
        {strokeDash && (
          <animate
            attributeName="stroke-dashoffset"
            values="0;-20"
            dur={isCoreEdge ? "1.5s" : "3s"}
            repeatCount="indefinite"
          />
        )}
      </path>

      {/* Selected: pulsing glow shimmer on top */}
      {isSelected && (
        <path
          d={d}
          stroke={strokeColor}
          strokeWidth={strokeWidth + 0.5}
          fill="none"
          strokeLinecap="round"
        >
          <animate
            attributeName="stroke-opacity"
            values="0.4;1;0.4"
            dur="2s"
            repeatCount="indefinite"
          />
        </path>
      )}
    </g>
  );
}
