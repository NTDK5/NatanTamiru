"use client";

import { useMapStore } from "@/store/mapStore";
import { ALL_NODES } from "@/data/systemMapData";
import { motion, AnimatePresence } from "framer-motion";

export default function Tooltip() {
  const { hoveredNodeId, viewport } = useMapStore();
  
  if (!hoveredNodeId) return null;
  const node = ALL_NODES.find(n => n.id === hoveredNodeId);
  if (!node || !node.insight) return null;

  // Project SVG coordinates to screen coordinates
  const screenX = node.x * viewport.scale + viewport.x;
  
  // Base offset
  let radiusOffset = 44;
  if (node.type === "core") radiusOffset = 52;
  else if (node.level === 2) radiusOffset = 28;
  else if (node.level === 3) radiusOffset = 16;
  
  const screenY = (node.y - radiusOffset) * viewport.scale + viewport.y - 12;

  return (
    <AnimatePresence>
      <motion.div
        key={node.id}
        initial={{ opacity: 0, scale: 0.95, y: 5 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 5 }}
        transition={{ duration: 0.2 }}
        style={{
          position: "fixed",
          left: screenX,
          top: screenY,
          transform: "translate(-50%, -100%)",
          background: "rgba(13, 14, 23, 0.95)",
          border: "1px solid rgba(255,255,255,0.1)",
          padding: "6px 12px",
          borderRadius: "6px",
          color: "rgba(255,255,255,0.85)",
          fontSize: "12px",
          fontFamily: "Inter, system-ui, sans-serif",
          pointerEvents: "none",
          zIndex: 100,
          whiteSpace: "nowrap",
          backdropFilter: "blur(8px)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.5)"
        }}
      >
        {node.insight}
      </motion.div>
    </AnimatePresence>
  );
}
