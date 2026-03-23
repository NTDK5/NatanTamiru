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
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
          padding: "8px 14px",
          borderRadius: "8px",
          color: "rgba(255,255,255,0.9)",
          fontSize: "12px",
          fontFamily: "Inter, system-ui, sans-serif",
          pointerEvents: "none",
          zIndex: 100,
          whiteSpace: "nowrap",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          boxShadow: "inset 0 0 20px rgba(255,255,255,0.02), 0 8px 32px rgba(0,0,0,0.4)"
        }}
      >
        {node.insight}
      </motion.div>
    </AnimatePresence>
  );
}
