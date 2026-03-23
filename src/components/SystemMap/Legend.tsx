"use client";

import { motion } from "framer-motion";
import { CATEGORY_COLORS, NodeCategory } from "@/data/systemMapData";

export default function Legend() {
  const systemLevels = [
    { label: "Core System", color: "#7A5CFF", size: "w-3 h-3" },
    { label: "Subsystem", color: "#00E5FF", size: "w-2.5 h-2.5" },
    { label: "Engineering Node", color: "#555577", size: "w-2 h-2" },
  ];

  const depthCategories: { key: NodeCategory; label: string }[] = [
    { key: "problems", label: "Problems" },
    { key: "challenges", label: "Challenges" },
    { key: "decisions", label: "Decisions" },
    { key: "edge_cases", label: "Edge Cases" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="fixed bottom-6 left-[196px] z-40 bg-[rgba(13,14,23,0.7)] backdrop-blur-xl border border-[rgba(255,255,255,0.08)] rounded-xl p-5 pointer-events-none"
      style={{
        boxShadow: "0 8px 32px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.05)",
        minWidth: "210px"
      }}
    >
      {/* System Architecture */}
      <section className="mb-6">
        <h3 className="text-[rgba(255,255,255,0.3)] text-[9px] font-bold tracking-[0.2em] mb-3 uppercase font-mono">
          System Architecture
        </h3>
        <div className="flex flex-col gap-2.5">
          {systemLevels.map(({ label, color, size }) => (
            <div key={label} className="flex items-center gap-3">
              <div 
                className={`${size} rounded-[2px]`} 
                style={{ 
                  backgroundColor: color,
                  boxShadow: `0 0 8px ${color}40`,
                  border: `1px solid ${color}40`
                }} 
              />
              <span className="text-[rgba(255,255,255,0.6)] text-[11px] font-medium tracking-wide">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Engineering Depth */}
      <section>
        <h3 className="text-[rgba(255,255,255,0.3)] text-[9px] font-bold tracking-[0.2em] mb-3 uppercase font-mono">
          Engineering Depth
        </h3>
        <div className="grid grid-cols-1 gap-2.5">
          {depthCategories.map(({ key, label }) => (
            <div key={key} className="flex items-center gap-3">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  backgroundColor: CATEGORY_COLORS[key],
                  boxShadow: `0 0 10px ${CATEGORY_COLORS[key]}60`
                }}
              />
              <span className="text-[rgba(255,255,255,0.6)] text-[11px] font-medium tracking-wide">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
