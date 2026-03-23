"use client";

import { ZoomIn, ZoomOut, RotateCcw, Maximize2 } from "lucide-react";
import { useMapStore } from "@/store/mapStore";
import { ALL_NODES } from "@/data/systemMapData";

export default function Controls() {
  const { viewport, setViewport, resetViewport, selectedNode, setSelectedNode, setRelatedNodeIds } = useMapStore();

  const zoom = (delta: number) => {
    const newScale = Math.min(Math.max(viewport.scale + delta, 0.25), 3);
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    // Zoom toward center
    const newX = centerX - (centerX - viewport.x) * (newScale / viewport.scale);
    const newY = centerY - (centerY - viewport.y) * (newScale / viewport.scale);
    setViewport({ x: newX, y: newY, scale: newScale });
  };

  const handleReset = () => {
    const defaultX = window.innerWidth / 2 - 820 * 0.75;
    const defaultY = window.innerHeight / 2 - 450 * 0.75;
    setViewport({ x: defaultX, y: defaultY, scale: 0.75 });
    setSelectedNode(null);
    setRelatedNodeIds(new Set());
  };

  const fitAll = () => {
    const xs = ALL_NODES.map((n) => n.x);
    const ys = ALL_NODES.map((n) => n.y);
    const minX = Math.min(...xs) - 60;
    const maxX = Math.max(...xs) + 60;
    const minY = Math.min(...ys) - 60;
    const maxY = Math.max(...ys) + 60;
    const worldW = maxX - minX;
    const worldH = maxY - minY;
    const screenW = window.innerWidth;
    const screenH = window.innerHeight;
    const scaleX = screenW / worldW;
    const scaleY = screenH / worldH;
    const newScale = Math.min(scaleX, scaleY, 1.2) * 0.85;
    const newX = screenW / 2 - ((minX + maxX) / 2) * newScale;
    const newY = screenH / 2 - ((minY + maxY) / 2) * newScale;
    setViewport({ x: newX, y: newY, scale: newScale });
    setSelectedNode(null);
    setRelatedNodeIds(new Set());
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 30,
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "12px",
        padding: "8px",
        boxShadow: "inset 0 0 20px rgba(255,255,255,0.02), 0 8px 32px rgba(0,0,0,0.4)",
      }}
    >
      {/* Zoom level indicator */}
      <div
        style={{
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "9px",
          letterSpacing: "0.12em",
          color: "rgba(255,255,255,0.25)",
          textAlign: "center",
          padding: "4px",
        }}
      >
        {Math.round(viewport.scale * 100)}%
      </div>

      <ControlBtn icon={<ZoomIn size={15} />} onClick={() => zoom(0.15)} title="Zoom In" />
      <ControlBtn icon={<ZoomOut size={15} />} onClick={() => zoom(-0.15)} title="Zoom Out" />
      <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", margin: "2px 0" }} />
      <ControlBtn icon={<RotateCcw size={15} />} onClick={handleReset} title="Reset View" />
      <ControlBtn icon={<Maximize2 size={15} />} onClick={fitAll} title="Fit All" />
    </div>
  );
}

function ControlBtn({
  icon,
  onClick,
  title,
}: {
  icon: React.ReactNode;
  onClick: () => void;
  title: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        width: "36px",
        height: "36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(255,255,255,0.02)",
        border: "1px solid transparent",
        borderRadius: "8px",
        color: "rgba(255,255,255,0.45)",
        cursor: "pointer",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "#00E5FF";
        e.currentTarget.style.borderColor = "rgba(0,229,255,0.3)";
        e.currentTarget.style.background = "rgba(0,229,255,0.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "rgba(255,255,255,0.45)";
        e.currentTarget.style.borderColor = "transparent";
        e.currentTarget.style.background = "rgba(255,255,255,0.02)";
      }}
    >
      {icon}
    </button>
  );
}
