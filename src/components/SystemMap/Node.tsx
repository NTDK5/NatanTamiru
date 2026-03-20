"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { SystemNode, ALL_NODES, EDGES } from "@/data/systemMapData";
import { useMapStore } from "@/store/mapStore";

interface NodeProps {
  node: SystemNode;
  scale: number;
}

const LEVEL_CONFIG = {
  1: {
    radius: 44,
    strokeColor: "#00E5FF",
    fillColor: "rgba(0,229,255,0.06)",
    labelSize: "13px",
    fontWeight: "600",
  },
  2: {
    radius: 28,
    strokeColor: "#7A5CFF",
    fillColor: "rgba(122,92,255,0.06)",
    labelSize: "11px",
    fontWeight: "500",
  },
  3: {
    radius: 16,
    strokeColor: "#7A5CFF",
    fillColor: "rgba(122,92,255,0.04)",
    labelSize: "10px",
    fontWeight: "400",
  },
  core: {
    radius: 52,
    strokeColor: "#00E5FF", // or purple? Prompt says cyan or purple. cyan is fine
    fillColor: "rgba(0,229,255,0.08)",
    labelSize: "14px",
    fontWeight: "700",
  }
};

const STATUS_INDICATOR: any = {
  active: "#00E5FF",
  stable: "#00E5FF",
  archived: "#555577",
  prototype: "#555577",
  wip: "#F59E0B",
  experimental: "#7A5CFF",
};

export default function Node({ node, scale }: NodeProps) {
  const {
    selectedNode,
    hoveredNodeId,
    relatedNodeIds,
    setSelectedNode,
    setHoveredNodeId,
    setRelatedNodeIds,
    setViewport,
    viewport,
  } = useMapStore();

  const isCore = node.type === "core";
  const isGhost = node.type === "ghost";
  const config = isCore ? LEVEL_CONFIG.core : LEVEL_CONFIG[node.level];
  const isHovered = hoveredNodeId === node.id;
  const isSelected = selectedNode?.id === node.id;
  const hasSelection = selectedNode !== null;
  const isRelated = relatedNodeIds.has(node.id);

  const isVisible = (() => {
    if (isCore) return true;
    if (node.level === 1) return true;
    if (node.level === 2) return scale >= 0.85 || isRelated;
    if (node.level === 3) return scale >= 1.85 || isRelated;
    return true;
  })();

  const opacity = (() => {
    if (!isVisible) return 0;
    if (!hasSelection && !hoveredNodeId) return isGhost ? 0.4 : 1;
    if (isSelected || isRelated) return isGhost ? 0.6 : 1;
    if (isHovered) return isGhost ? 0.8 : 1;
    return 0.12;
  })();

  const getRelatedNodes = useCallback(
    (nodeId: string): Set<string> => {
      const related = new Set<string>([nodeId]);
      // Add parent
      const n = ALL_NODES.find((x) => x.id === nodeId);
      if (n?.parentId) related.add(n.parentId);
      // Add direct children via edges
      EDGES.forEach((e) => {
        if (e.from === nodeId) related.add(e.to);
        if (e.to === nodeId) related.add(e.from);
      });
      return related;
    },
    []
  );

  const handleClick = useCallback(() => {
    if (isSelected) {
      setSelectedNode(null);
      setRelatedNodeIds(new Set());
      return;
    }
    setSelectedNode(node);
    setRelatedNodeIds(getRelatedNodes(node.id));
    // Animate viewport to center on node
    const targetX = -node.x * viewport.scale + window.innerWidth / 2;
    const targetY = -node.y * viewport.scale + window.innerHeight / 2;
    setViewport({ ...viewport, x: targetX, y: targetY });
  }, [isSelected, node, viewport, setSelectedNode, setRelatedNodeIds, getRelatedNodes, setViewport]);

  const handleMouseEnter = useCallback(() => {
    setHoveredNodeId(node.id);
  }, [node.id, setHoveredNodeId]);

  const handleMouseLeave = useCallback(() => {
    setHoveredNodeId(null);
  }, [setHoveredNodeId]);

  if (!isVisible && opacity === 0) return null;

  const strokeWidth = isSelected ? 2 : isHovered ? 1.5 : 1;
  const strokeOpacity = isSelected ? 1 : isHovered ? 0.9 : 0.4;

  // Label visibility: always show L1 and Core, show L2 at scale 0.6+, L3 at 1.2+
  const showLabel =
    isCore ||
    node.level === 1 ||
    (node.level === 2 && scale >= 0.55) ||
    (node.level === 3 && scale >= 1.1);

  const hoverLabelText = isCore && isHovered ? "Core Identity" : node.label;
  const hoverScale = isCore && isHovered ? 1.08 : 1;
  const glowRadius = isCore ? config.radius + 24 : config.radius + 14;

  const depthRings = Array.from({ length: node.depthLevel || 1 });

  return (
    <motion.g
      style={{ opacity, cursor: "pointer" }}
      initial={false}
      animate={{ opacity, scale: hoverScale }}
      transition={{ duration: 0.3 }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      transform={hoverScale !== 1 ? `translate(${node.x - node.x * hoverScale}, ${node.y - node.y * hoverScale})` : undefined}
    >
      {/* Outer glow ring on hover/select */}
      {(isHovered || isSelected || isCore) && !isGhost && (
        <circle
          cx={node.x}
          cy={node.y}
          r={glowRadius}
          fill="none"
          stroke={config.strokeColor}
          strokeWidth={isCore ? 1.5 : 1}
          style={{ opacity: isCore && !isHovered && !isSelected ? 0.08 : 0.15, filter: "blur(4px)" }}
        />
      )}

      {/* Depth Indicator Rings */}
      {!isGhost && depthRings.map((_, i) => (
        <motion.circle
          key={`ring-${i}`}
          cx={node.x}
          cy={node.y}
          r={config.radius + 8 + i * 5}
          fill="none"
          stroke={config.strokeColor}
          strokeWidth={0.5}
          strokeOpacity={0.15 + (depthRings.length - i - 1) * 0.1}
          strokeDasharray="2 4"
          animate={{ scale: isHovered ? 1.05 + i * 0.02 : 1 }}
          transition={{ duration: 0.4, ease: "backOut" }}
        />
      ))}

      {/* Ghost dashed border */}
      {isGhost && (
        <circle
          cx={node.x}
          cy={node.y}
          r={config.radius + 4}
          fill="none"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth={1}
          strokeDasharray="4 4"
        />
      )}

      {/* Pulse ring for selected */}
      {isSelected && (
        <circle
          cx={node.x}
          cy={node.y}
          r={config.radius + 6}
          fill="none"
          stroke={config.strokeColor}
          strokeWidth={1}
          style={{ opacity: 0.3 }}
        >
          <animate
            attributeName="r"
            values={`${config.radius + 4};${config.radius + 20};${config.radius + 4}`}
            dur="2.5s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.4;0;0.4"
            dur="2.5s"
            repeatCount="indefinite"
          />
        </circle>
      )}

      {/* Main node circle */}
      <circle
        cx={node.x}
        cy={node.y}
        r={config.radius}
        fill={isGhost ? "rgba(0,0,0,0.5)" : isSelected || isHovered || isCore ? `rgba(${isCore ? "0,229,255" : node.level === 1 ? "0,229,255" : "122,92,255"},${isCore ? 0.15 : 0.12})` : config.fillColor}
        stroke={isGhost ? "rgba(255,255,255,0.2)" : config.strokeColor}
        strokeWidth={strokeWidth}
        style={{
          opacity: strokeOpacity,
          filter: isSelected || isHovered && !isGhost ? `drop-shadow(0 0 8px ${config.strokeColor}40)` : "none",
          transition: "all 0.25s ease",
        }}
      />

      {/* Status indicator dot */}
      <circle
        cx={node.x + config.radius * 0.65}
        cy={node.y - config.radius * 0.65}
        r={node.level === 1 ? 5 : 3.5}
        fill={STATUS_INDICATOR[node.status]}
        style={{ opacity: 0.9 }}
      />

      {/* Level indicator inner ring — only L1 */}
      {node.level === 1 && (
        <circle
          cx={node.x}
          cy={node.y}
          r={config.radius * 0.55}
          fill="none"
          stroke={config.strokeColor}
          strokeWidth={0.5}
          style={{ opacity: 0.2 }}
        />
      )}

      {/* Label and Status */}
      {showLabel && (
        <g style={{ transition: "opacity 0.2s ease" }}>
          <text
            x={node.x}
            y={node.y + config.radius + (isCore ? 22 : node.level === 1 ? 18 : node.level === 2 ? 14 : 11)}
            textAnchor="middle"
            fill={isSelected || isHovered ? (isGhost ? "#FFFFFF" : config.strokeColor) : "rgba(255,255,255,0.75)"}
            fontSize={config.labelSize}
            fontWeight={config.fontWeight}
            fontFamily="Inter, system-ui, sans-serif"
            style={{ transition: "fill 0.2s ease", pointerEvents: "none" }}
          >
            {hoverLabelText}
          </text>
          
          {/* Status Badge (Level 1) */}
          {node.level === 1 && !isCore && node.status && (
            <g
              transform={`translate(${node.x}, ${node.y + config.radius + 34})`}
              style={{ pointerEvents: "none" }}
            >
              <rect
                x={-24}
                y={0}
                width={48}
                height={14}
                rx={2}
                fill={`${STATUS_INDICATOR[node.status] || "#555577"}15`}
                stroke={`${STATUS_INDICATOR[node.status] || "#555577"}40`}
                strokeWidth={0.5}
              />
              <text
                x={0}
                y={10}
                textAnchor="middle"
                fill={STATUS_INDICATOR[node.status] || "#555577"}
                fontSize="8px"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="500"
              >
                {node.status.toUpperCase()}
              </text>
            </g>
          )}
        </g>
      )}
    </motion.g>
  );
}
