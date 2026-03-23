"use client";

import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useMapStore } from "@/store/mapStore";
import { X, Layers, Cpu, Zap, TrendingUp, AlertTriangle, User, Terminal, Link as LinkIcon, ExternalLink, Target, Github, Globe } from "lucide-react";

export default function NodePanel() {
  const { selectedNode, isPanelOpen, setPanelOpen, setSelectedNode, setRelatedNodeIds } = useMapStore();

  const handleClose = () => {
    setSelectedNode(null);
    setRelatedNodeIds(new Set());
    setPanelOpen(false);
  };

  const levelLabel = selectedNode
    ? selectedNode.level === 1
      ? "CORE SYSTEM"
      : selectedNode.level === 2
      ? "SUBSYSTEM"
      : "ENGINEERING NODE"
    : "";

  const statusColor = selectedNode?.status === "active"
    ? "#00E5FF"
    : selectedNode?.status === "wip"
    ? "#F59E0B"
    : "#555577";

  const isCore = selectedNode?.type === "core";

  return (
    <AnimatePresence>
      {isPanelOpen && selectedNode && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ background: "rgba(10,10,15,0.55)", backdropFilter: "blur(2px)" }}
            onClick={handleClose}
          />

          {/* Panel */}
          <motion.aside
            className="fixed right-0 top-0 bottom-0 z-50 flex flex-col"
            style={{
              width: "min(460px, 92vw)",
              background: isCore ? "#11121A" : "#0D0E17",
              borderLeft: "1px solid rgba(255,255,255,0.07)",
              boxShadow: "-20px 0 60px rgba(0,0,0,0.6)",
              overflow: "hidden",
            }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
          >
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 z-10"
              style={{
                color: "rgba(255,255,255,0.35)",
                transition: "color 0.2s ease",
                padding: "6px",
                background: "rgba(0,0,0,0.2)",
                borderRadius: "50%",
                backdropFilter: "blur(4px)"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
            >
              <X size={18} />
            </button>

            {isCore && selectedNode.identity ? (
              <IdentityContent node={selectedNode} />
            ) : selectedNode.panel ? (
              <ProjectContent node={selectedNode} levelLabel={levelLabel} statusColor={statusColor} />
            ) : null}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function ProjectContent({ node, levelLabel, statusColor }: { node: any; levelLabel: string; statusColor: string; }) {
  return (
    <>
      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "24px 28px 20px",
          background: "linear-gradient(180deg, rgba(0,229,255,0.03) 0%, transparent 100%)",
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  color: statusColor,
                  border: `1px solid ${statusColor}40`,
                  padding: "2px 8px",
                  borderRadius: "2px",
                }}
              >
                {levelLabel}
              </span>
              <span
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "9px",
                  letterSpacing: "0.15em",
                  color: "rgba(255,255,255,0.25)",
                }}
              >
                {node.status.toUpperCase()}
              </span>
            </div>
            <h2
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: "18px",
                fontWeight: 600,
                color: "#FFFFFF",
                lineHeight: 1.3,
              }}
            >
              {node.panel.title}
            </h2>
            {node.tech && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {node.tech.map((t: string) => (
                  <span
                    key={t}
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "9px",
                      color: "rgba(122,92,255,0.9)",
                      background: "rgba(122,92,255,0.08)",
                      border: "1px solid rgba(122,92,255,0.2)",
                      padding: "2px 7px",
                      borderRadius: "2px",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto" style={{ padding: "0 28px 32px" }}>
        <Section icon={<AlertTriangle size={13} />} color="#F59E0B" label="PROBLEM">
          <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.65, fontSize: "13.5px" }}>
            {node.panel.problem}
          </p>
        </Section>

        <Section icon={<Layers size={13} />} color="#00E5FF" label="CHALLENGES">
          <ul className="space-y-2">
            {node.panel.challenges.map((c: string, i: number) => (
              <li key={i} className="flex items-start gap-2.5">
                <span style={{ color: "#00E5FF", marginTop: "3px", flexShrink: 0, fontFamily: "JetBrains Mono, monospace", fontSize: "11px" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "13.5px", lineHeight: 1.55 }}>{c}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section icon={<Cpu size={13} />} color="#7A5CFF" label="SOLUTION">
          <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.65, fontSize: "13.5px" }}>
            {node.panel.solution}
          </p>
        </Section>

        <Section icon={<Zap size={13} />} color="#7A5CFF" label="TECHNICAL DECISIONS">
          <ul className="space-y-2">
            {node.panel.decisions.map((d: string, i: number) => (
              <li key={i} className="flex items-start gap-2.5">
                <span style={{ color: "#7A5CFF", flexShrink: 0, marginTop: "3px", fontSize: "14px" }}>→</span>
                <span style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", lineHeight: 1.6, fontFamily: "JetBrains Mono, monospace" }}>
                  {d}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section icon={<TrendingUp size={13} />} color="#00E5FF" label="IMPACT">
          <p
            style={{
              color: "rgba(255,255,255,0.7)",
              lineHeight: 1.65,
              fontSize: "13.5px",
              background: "rgba(0,229,255,0.03)",
              border: "1px solid rgba(0,229,255,0.1)",
              borderRadius: "4px",
              padding: "12px 14px",
            }}
          >
            {node.panel.impact}
          </p>
        </Section>

        {node.links && (Object.keys(node.links).length > 0) && (
          <Section icon={<LinkIcon size={13} />} color="#7A5CFF" label="PROJECT LINKS">
            <div className="flex flex-col gap-2.5 mt-1">
              {node.links.demo && (
                <a
                  href={node.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between"
                  style={{
                    padding: "12px 16px",
                    background: "linear-gradient(90deg, rgba(0,229,255,0.06) 0%, rgba(0,229,255,0.01) 100%)",
                    border: "1px solid rgba(0,229,255,0.15)",
                    borderRadius: "8px",
                    textDecoration: "none",
                    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "linear-gradient(90deg, rgba(0,229,255,0.1) 0%, rgba(0,229,255,0.02) 100%)";
                    e.currentTarget.style.borderColor = "rgba(0,229,255,0.3)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,229,255,0.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "linear-gradient(90deg, rgba(0,229,255,0.06) 0%, rgba(0,229,255,0.01) 100%)";
                    e.currentTarget.style.borderColor = "rgba(0,229,255,0.15)";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="flex items-center gap-3.5">
                    <div style={{ background: "rgba(0,229,255,0.12)", padding: "8px", borderRadius: "6px" }}>
                      <Globe size={16} color="#00E5FF" />
                    </div>
                    <div>
                      <div style={{ color: "#FFFFFF", fontSize: "13.5px", fontWeight: 500, lineHeight: 1 }}>Live Demo</div>
                      <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "11.5px", marginTop: "5px" }}>View the project in action</div>
                    </div>
                  </div>
                  <ExternalLink size={14} color="#00E5FF" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </a>
              )}
              {node.links.github && (
                <a
                  href={node.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between"
                  style={{
                    padding: "12px 16px",
                    background: "rgba(255,255,255,0.02)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "8px",
                    textDecoration: "none",
                    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                    e.currentTarget.style.transform = "translateY(-1px)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.02)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div className="flex items-center gap-3.5">
                    <div style={{ background: "rgba(255,255,255,0.06)", padding: "8px", borderRadius: "6px" }}>
                      <Github size={16} color="rgba(255,255,255,0.9)" />
                    </div>
                    <div>
                      <div style={{ color: "#FFFFFF", fontSize: "13.5px", fontWeight: 500, lineHeight: 1 }}>Source Code</div>
                      <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "11.5px", marginTop: "5px" }}>View repository on GitHub</div>
                    </div>
                  </div>
                  <ExternalLink size={14} color="rgba(255,255,255,0.5)" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </a>
              )}
            </div>
          </Section>
        )}

        {/* Node ID footer */}
        <div
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "10px",
            color: "rgba(255,255,255,0.15)",
            marginTop: "24px",
            letterSpacing: "0.1em",
          }}
        >
          NODE::{node.id.toUpperCase()} / L{node.level}
        </div>
      </div>
    </>
  );
}

function IdentityContent({ node }: { node: any; }) {
  const { identity } = node;
  return (
    <>
      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          padding: "32px 28px 24px",
          background: "linear-gradient(180deg, rgba(122,92,255,0.04) 0%, transparent 100%)",
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h2
              style={{
                fontFamily: "Inter, system-ui, sans-serif",
                fontSize: "24px",
                fontWeight: 600,
                color: "#FFFFFF",
                lineHeight: 1.2,
                marginBottom: "4px"
              }}
            >
              {node.label}
            </h2>
            <div
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "12px",
                color: "#7A5CFF",
                marginBottom: "16px",
                letterSpacing: "0.05em"
              }}
            >
              {identity.subtitle}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#00E5FF", boxShadow: "0 0 8px rgba(0,229,255,0.6)" }} />
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", fontFamily: "JetBrains Mono, monospace" }}>
                  Active — Building
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", fontFamily: "JetBrains Mono, monospace" }}>
                  📍 {identity.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto" style={{ padding: "0 28px 32px" }}>
        
        <Section icon={<User size={13} />} color="#00E5FF" label="IDENTITY">
          <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.7, fontSize: "14px" }}>
            {identity.description}
          </p>
        </Section>

        <Section icon={<Terminal size={13} />} color="#7A5CFF" label="APPROACH">
          <ul className="space-y-2.5">
            {identity.approach.map((item: string, i: number) => (
              <li key={i} className="flex items-center gap-2.5">
                <div style={{ width: "4px", height: "4px", background: "rgba(122,92,255,0.5)", borderRadius: "50%" }} />
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13.5px" }}>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section icon={<Cpu size={13} />} color="#00E5FF" label="CAPABILITIES">
          <ul className="space-y-2.5">
            {identity.capabilities.map((item: string, i: number) => (
              <li key={i} className="flex items-center gap-2.5">
                <div style={{ width: "4px", height: "4px", background: "rgba(0,229,255,0.5)", borderRadius: "50%" }} />
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13.5px" }}>{item}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section icon={<LinkIcon size={13} />} color="#7A5CFF" label="ENDPOINTS">
          <div className="flex flex-col gap-2">
            {identity.endpoints.map((ep: any, i: number) => (
              <a
                key={i}
                href={ep.url}
                target={ep.url.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between"
                style={{
                  padding: "10px 14px",
                  background: "rgba(122,92,255,0.03)",
                  border: "1px solid rgba(122,92,255,0.15)",
                  borderRadius: "6px",
                  textDecoration: "none",
                  transition: "all 0.2s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(122,92,255,0.08)";
                  e.currentTarget.style.borderColor = "rgba(122,92,255,0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(122,92,255,0.03)";
                  e.currentTarget.style.borderColor = "rgba(122,92,255,0.15)";
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span style={{ color: "rgba(255,255,255,0.85)", fontSize: "13px", fontWeight: 500 }}>
                    {ep.label}
                  </span>
                </div>
                <ExternalLink size={12} color="rgba(122,92,255,0.6)" className="group-hover:opacity-100 opacity-50 transition-opacity" />
              </a>
            ))}
          </div>
        </Section>

        <Section icon={<Target size={13} />} color="#00E5FF" label="CURRENT FOCUS">
          <ul className="space-y-2.5">
            {identity.focus.map((item: string, i: number) => (
              <li key={i} className="flex items-center gap-2.5">
                <span style={{ color: "#00E5FF", flexShrink: 0, marginTop: "1px", fontSize: "13px" }}>›</span>
                <span style={{ color: "rgba(255,255,255,0.7)", fontSize: "13.5px" }}>{item}</span>
              </li>
            ))}
          </ul>
        </Section>
        
        {/* Node ID footer */}
        <div
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "10px",
            color: "rgba(255,255,255,0.15)",
            marginTop: "32px",
            letterSpacing: "0.1em",
            textAlign: "center"
          }}
        >
          SYS::ORIGIN
        </div>
      </div>
    </>
  );
}

function Section({
  icon,
  color,
  label,
  children,
}: {
  icon: ReactNode;
  color: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div style={{ marginTop: "28px" }}>
      <div className="flex items-center gap-2 mb-3">
        <span style={{ color }}>{icon}</span>
        <span
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "9px",
            letterSpacing: "0.2em",
            color: "rgba(255,255,255,0.3)",
          }}
        >
          {label}
        </span>
        <div
          style={{
            flex: 1,
            height: "1px",
            background: "rgba(255,255,255,0.04)",
          }}
        />
      </div>
      {children}
    </div>
  );
}
