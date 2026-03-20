"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ALL_NODES, SystemNode } from "@/data/systemMapData";
import { useMapStore } from "@/store/mapStore";
import { useMemo } from "react";

const CATEGORY_COLORS = {
  problems: "#F59E0B", // Amber
  challenges: "#00E5FF", // Cyan
  decisions: "#7A5CFF", // Purple
  edge_cases: "#EF4444", // Red
};

export default function DepthNodes() {
  const { viewport, selectedNode } = useMapStore();

  const activeSubsystems = useMemo(() => {
    return ALL_NODES.filter(
      (n) =>
        n.level === 2 &&
        n.type !== "ghost" &&
        n.depth &&
        (viewport.scale > 2 || selectedNode?.id === n.id)
    );
  }, [viewport.scale, selectedNode]);

  return (
    <g>
      <AnimatePresence>
        {activeSubsystems.map((subsystem) => (
          <RadialCluster key={subsystem.id} node={subsystem} />
        ))}
      </AnimatePresence>
    </g>
  );
}

function RadialCluster({ node }: { node: SystemNode }) {
  const depthItems = useMemo(() => {
    if (!node.depth) return [];
    const items: Array<{ key: string; val: string }> = [];
    Object.entries(node.depth).forEach(([key, values]) => {
      values.forEach((val) => items.push({ key, val }));
    });
    return items;
  }, [node]);

  if (depthItems.length === 0) return null;

  const total = depthItems.length;
  const radius = 130; // Push them safely away to avoid subsystem overlays

  return (
    <motion.g
      initial="hidden"
      animate="visible"
      exit="hidden"
      variants={{
        visible: { transition: { staggerChildren: 0.05 } },
        hidden: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
      }}
    >
      {depthItems.map((item, i) => {
        // Calculate an outward-facing fan rather than a full overlapping circle
        // Base it off where the node is relative to the center (approx 820, 450)
        let angleToCenter = Math.atan2(node.y - 450, node.x - 820);
        if (isNaN(angleToCenter)) angleToCenter = 0;
        
        const spreadAngle = Math.PI * 1.4; // 250 degree fan
        const startAngle = angleToCenter - spreadAngle / 2;
        const offset = total > 1 ? i / (total - 1) : 0.5;
        const angle = startAngle + offset * spreadAngle;

        const x = node.x + Math.cos(angle) * radius;
        const y = node.y + Math.sin(angle) * radius;
        const color = CATEGORY_COLORS[item.key as keyof typeof CATEGORY_COLORS] || "#fff";

        // Add subtle curving for the connection line
        const cx = node.x + Math.cos(angle - 0.5) * (radius * 0.5);
        const cy = node.y + Math.sin(angle - 0.5) * (radius * 0.5);

        return (
          <motion.g key={`${item.key}-${i}`}>
            {/* Draw edge outward with Bezier curve */}
            <motion.path
              d={`M ${node.x} ${node.y} Q ${cx} ${cy} ${x} ${y}`}
              stroke={color}
              strokeWidth={0.6}
              strokeOpacity={0.4}
              strokeDasharray="2 2"
              fill="none"
              variants={{
                hidden: { pathLength: 0, opacity: 0 },
                visible: { pathLength: 1, opacity: 1, transition: { duration: 0.4 } },
              }}
            />
            {/* Node and Label */}
            <motion.g
              variants={{
                hidden: { opacity: 0, scale: 0 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
              }}
            >
              <circle cx={x} cy={y} r={2.5} fill={color} />
              <text
                x={x + (x > node.x ? 8 : -8)}
                y={y + 3}
                textAnchor={x > node.x ? "start" : "end"}
                fill="rgba(255,255,255,0.75)"
                fontSize="7.5px"
                fontFamily="Inter, system-ui, sans-serif"
                style={{ pointerEvents: "none" }}
              >
                {item.val}
              </text>
            </motion.g>
          </motion.g>
        );
      })}
    </motion.g>
  );
}
