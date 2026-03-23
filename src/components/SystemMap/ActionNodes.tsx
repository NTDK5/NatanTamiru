"use client";

import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMapStore } from "@/store/mapStore";
import { NODE_MAP } from "@/data/systemMapData";

interface ActionNode {
  id: string;
  label: string;
  icon: string;
  url: string;
  tooltip: string;
  offsetX: number;
  offsetY: number;
}

const ACTION_NODE_RADIUS = 18;
const ACCENT_COLOR = "#9F7AEA";
const ACCENT_RGB = "159,122,234";

export default function ActionNodes() {
  const { actionNodeParentId, setHoveredNodeId } = useMapStore();

  const parentNode = actionNodeParentId ? NODE_MAP[actionNodeParentId] : null;
  const parentData = parentNode as (typeof parentNode & { github?: string; demo?: string }) | null;

  const actionNodes = useMemo<ActionNode[]>(() => {
    if (!parentData) return [];
    const nodes: ActionNode[] = [];
    if (parentData.github) {
      nodes.push({
        id: `${parentData.id}-github`,
        label: "Code",
        icon: "</>",
        url: parentData.github,
        tooltip: "Open GitHub Repository",
        offsetX: -68,
        offsetY: -62,
      });
    }
    if (parentData.demo) {
      nodes.push({
        id: `${parentData.id}-demo`,
        label: "Demo",
        icon: "↗",
        url: parentData.demo,
        tooltip: "Open Live Demo",
        offsetX: parentData.github ? 68 : 0,
        offsetY: -62,
      });
    }
    return nodes;
  }, [parentData]);

  if (!parentData) return null;

  const px = parentData.x;
  const py = parentData.y;

  return (
    <AnimatePresence>
      {actionNodes.map((an, i) => {
        const nx = px + an.offsetX;
        const ny = py + an.offsetY;

        // Control point for connecting line
        const cx = (px + nx) / 2;
        const cy = (py + ny) / 2 - 10;

        return (
          <motion.g
            key={an.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 22,
              delay: i * 0.08,
            }}
            style={{ transformOrigin: `${px}px ${py}px`, cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              window.open(an.url, "_blank", "noopener,noreferrer");
            }}
            onMouseEnter={() => setHoveredNodeId(an.id)}
            onMouseLeave={() => setHoveredNodeId(null)}
          >
            {/* Connecting dashed line */}
            <motion.path
              d={`M ${px} ${py} Q ${cx} ${cy} ${nx} ${ny}`}
              stroke={ACCENT_COLOR}
              strokeWidth={0.8}
              strokeOpacity={0.5}
              strokeDasharray="3 4"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            />

            {/* Outer glow ring */}
            <circle
              cx={nx}
              cy={ny}
              r={ACTION_NODE_RADIUS + 8}
              fill="none"
              stroke={ACCENT_COLOR}
              strokeWidth={1}
              style={{
                opacity: 0.12,
                filter: "blur(3px)",
              }}
            />

            {/* Main node circle */}
            <motion.circle
              cx={nx}
              cy={ny}
              r={ACTION_NODE_RADIUS}
              fill={`rgba(${ACCENT_RGB}, 0.10)`}
              stroke={ACCENT_COLOR}
              strokeWidth={1.2}
              style={{
                filter: `drop-shadow(0 0 6px rgba(${ACCENT_RGB}, 0.5))`,
                transition: "all 0.2s ease",
              }}
              whileHover={{
                r: ACTION_NODE_RADIUS + 2,
                transition: { duration: 0.15 },
              }}
            />

            {/* Icon */}
            <text
              x={nx}
              y={ny - 2}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={ACCENT_COLOR}
              fontSize="10px"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
              style={{ pointerEvents: "none", userSelect: "none" }}
            >
              {an.icon}
            </text>

            {/* Label below */}
            <text
              x={nx}
              y={ny + ACTION_NODE_RADIUS + 10}
              textAnchor="middle"
              fill={ACCENT_COLOR}
              fontSize="8px"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="500"
              style={{ pointerEvents: "none", userSelect: "none", opacity: 0.85 }}
            >
              {an.label}
            </text>

            {/* Tooltip */}
            <ActionTooltip
              x={nx}
              y={ny - ACTION_NODE_RADIUS - 14}
              text={an.tooltip}
            />
          </motion.g>
        );
      })}
    </AnimatePresence>
  );
}

function ActionTooltip({
  x,
  y,
  text,
}: {
  x: number;
  y: number;
  text: string;
}) {
  const w = text.length * 5.5 + 16;
  return (
    <g style={{ pointerEvents: "none", opacity: 0 }} className="action-tooltip">
      <rect
        x={x - w / 2}
        y={y - 18}
        width={w}
        height={16}
        rx={3}
        fill="rgba(10,10,15,0.92)"
        stroke={`rgba(${ACCENT_RGB},0.4)`}
        strokeWidth={0.6}
      />
      <text
        x={x}
        y={y - 6}
        textAnchor="middle"
        fill={`rgba(${ACCENT_RGB},0.9)`}
        fontSize="7px"
        fontFamily="JetBrains Mono, monospace"
      >
        {text}
      </text>
    </g>
  );
}
