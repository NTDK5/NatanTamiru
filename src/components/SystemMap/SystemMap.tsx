"use client";

import React, {
  useRef,
  useCallback,
  useEffect,
  useState,
  MouseEvent,
  TouchEvent,
} from "react";
import { ALL_NODES, EDGES } from "@/data/systemMapData";
import { useMapStore } from "@/store/mapStore";
import Node from "./Node";
import Edge from "./Edge";
import BackgroundGrid from "./BackgroundGrid";
import MiniMap from "./MiniMap";
import Controls from "./Controls";
import NodePanel from "./NodePanel";
import DepthNodes from "./DepthNodes";
import Tooltip from "./Tooltip";

const MIN_SCALE = 0.2;
const MAX_SCALE = 3.5;
const INERTIA_DAMPING = 0.87;
const SCROLL_SENSITIVITY = 0.001;

export default function SystemMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const rAfRef = useRef<number | null>(null);
  const [dimensions, setDimensions] = useState({ w: 1440, h: 900 });

  const { viewport, setViewport, resetViewport, selectedNode } = useMapStore();
  // Keep viewport in a ref to avoid stale closures inside callbacks
  const viewportRef = useRef(viewport);
  useEffect(() => { viewportRef.current = viewport; }, [viewport]);

  // Handle window resize
  useEffect(() => {
    const update = () =>
      setDimensions({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Center on mount
  useEffect(() => {
    // Focus on core-natan (820, 450)
    const defaultX = dimensions.w / 2 - 820 * 0.75;
    const defaultY = dimensions.h / 2 - 450 * 0.75;
    setViewport({ x: defaultX, y: defaultY, scale: 0.75 });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Inertia loop ──────────────────────────────────────────────
  const stopInertia = useCallback(() => {
    if (rAfRef.current !== null) {
      cancelAnimationFrame(rAfRef.current);
      rAfRef.current = null;
    }
  }, []);

  const startInertia = useCallback(() => {
    stopInertia();
    const loop = () => {
      velocity.current.x *= INERTIA_DAMPING;
      velocity.current.y *= INERTIA_DAMPING;
      if (
        Math.abs(velocity.current.x) < 0.3 &&
        Math.abs(velocity.current.y) < 0.3
      ) {
        stopInertia();
        return;
      }
      const prev = viewportRef.current;
      setViewport({
        ...prev,
        x: prev.x + velocity.current.x,
        y: prev.y + velocity.current.y,
      });
      rAfRef.current = requestAnimationFrame(loop);
    };
    rAfRef.current = requestAnimationFrame(loop);
  }, [setViewport, stopInertia]);

  // ── Mouse events ──────────────────────────────────────────────
  const handleMouseDown = useCallback((e: MouseEvent) => {
    if (e.button !== 0) return;
    isDragging.current = true;
    lastPointer.current = { x: e.clientX, y: e.clientY };
    velocity.current = { x: 0, y: 0 };
    stopInertia();
    if (containerRef.current) containerRef.current.style.cursor = "grabbing";
  }, [stopInertia]);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - lastPointer.current.x;
      const dy = e.clientY - lastPointer.current.y;
      velocity.current = { x: dx, y: dy };
      lastPointer.current = { x: e.clientX, y: e.clientY };
      const prev = viewportRef.current;
      setViewport({ ...prev, x: prev.x + dx, y: prev.y + dy });
    },
    [setViewport]
  );

  const handleMouseUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (containerRef.current) containerRef.current.style.cursor = "grab";
    startInertia();
  }, [startInertia]);

  // ── Scroll / pinch zoom ───────────────────────────────────────
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      const delta = -e.deltaY * SCROLL_SENSITIVITY;
      const newScale = Math.min(
        Math.max(viewport.scale * (1 + delta * 3), MIN_SCALE),
        MAX_SCALE
      );

      // Zoom toward cursor position
      const rect = containerRef.current?.getBoundingClientRect();
      const cursorX = rect ? e.clientX - rect.left : e.clientX;
      const cursorY = rect ? e.clientY - rect.top : e.clientY;

      const scaleFactor = newScale / viewport.scale;
      const newX = cursorX - (cursorX - viewport.x) * scaleFactor;
      const newY = cursorY - (cursorY - viewport.y) * scaleFactor;

      setViewport({ x: newX, y: newY, scale: newScale });
    },
    [viewport, setViewport]
  );

  // Touch support
  const lastTouchDist = useRef<number | null>(null);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (e.touches.length === 1) {
      isDragging.current = true;
      lastPointer.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      velocity.current = { x: 0, y: 0 };
      stopInertia();
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      lastTouchDist.current = Math.sqrt(dx * dx + dy * dy);
    }
  }, [stopInertia]);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 1 && isDragging.current) {
        const dx = e.touches[0].clientX - lastPointer.current.x;
        const dy = e.touches[0].clientY - lastPointer.current.y;
        velocity.current = { x: dx, y: dy };
        lastPointer.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        const prev = viewportRef.current;
        setViewport({ ...prev, x: prev.x + dx, y: prev.y + dy });
      } else if (e.touches.length === 2 && lastTouchDist.current !== null) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const factor = dist / lastTouchDist.current;
        lastTouchDist.current = dist;
        const prev = viewportRef.current;
        const newScale = Math.min(Math.max(prev.scale * factor, MIN_SCALE), MAX_SCALE);
        setViewport({ ...prev, scale: newScale });
      }
    },
    [setViewport]
  );

  const handleTouchEnd = useCallback(() => {
    isDragging.current = false;
    lastTouchDist.current = null;
    startInertia();
  }, [startInertia]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        useMapStore.getState().setSelectedNode(null);
        useMapStore.getState().setRelatedNodeIds(new Set());
      }
      if (e.key === "0" && e.metaKey) {
        const defaultX = window.innerWidth / 2 - 820 * 0.75;
        const defaultY = window.innerHeight / 2 - 450 * 0.75;
        setViewport({ x: defaultX, y: defaultY, scale: 0.75 });
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [setViewport]);

  // Compute SVG viewbox bounds
  const svgWidth = 1800;
  const svgHeight = 1000;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#0A0A0F",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <BackgroundGrid viewport={viewport} />

      {/* Interaction layer */}
      <div
        ref={containerRef}
        style={{
          position: "absolute",
          inset: 0,
          cursor: "grab",
          userSelect: "none",
          touchAction: "none",
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Transformed SVG canvas */}
        <svg
          style={{
            position: "absolute",
            transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.scale})`,
            transformOrigin: "0 0",
            willChange: "transform",
            overflow: "visible",
          }}
          width={svgWidth}
          height={svgHeight}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        >
          {/* Edges (rendered first / behind nodes) */}
          <g>
            {EDGES.map((edge) => (
              <Edge key={edge.id} edge={edge} />
            ))}
          </g>

          {/* Subsystem Challenge / Information depth nodes */}
          <DepthNodes />

          {/* Nodes */}
          <g>
            {ALL_NODES.map((node) => (
              <Node key={node.id} node={node} scale={viewport.scale} />
            ))}
          </g>
        </svg>
      </div>

      {/* HUD: Header */}
      <Header />

      {/* HUD: MiniMap */}
      <MiniMap />

      {/* HUD: Controls */}
      <Controls />

      {/* HUD: Node Panel */}
      <NodePanel />
      
      {/* HUD: Hover Data Tooltip */}
      <Tooltip />

      {/* Background vignette */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(10,10,15,0.7) 100%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
    </div>
  );
}

function Header() {
  const { selectedNode } = useMapStore();

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 20,
        padding: "18px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "linear-gradient(180deg, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0) 100%)",
        pointerEvents: "none",
      }}
    >
      <div>
        <div
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "10px",
            letterSpacing: "0.25em",
            color: "#00E5FF",
            marginBottom: "4px",
          }}
        >
          SYSTEM/EXPLORER v1.0
        </div>
        <h1
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: "20px",
            fontWeight: 700,
            color: "#FFFFFF",
            letterSpacing: "-0.02em",
          }}
        >
          Natan&apos;s Engineering Map
        </h1>
      </div>
      <div
        style={{
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "10px",
          color: "rgba(255,255,255,0.22)",
          letterSpacing: "0.12em",
          textAlign: "right",
        }}
      >
        <div>SCROLL TO ZOOM · DRAG TO PAN</div>
        <div style={{ marginTop: "3px", color: "rgba(255,255,255,0.12)" }}>
          CLICK NODE TO INSPECT
        </div>
        {selectedNode && (
          <div
            style={{
              marginTop: "6px",
              color: "#00E5FF",
              fontSize: "9px",
              letterSpacing: "0.18em",
            }}
          >
            ↓ ESC TO CLOSE
          </div>
        )}
      </div>
    </header>
  );
}
