import { create } from "zustand";
import { SystemNode } from "@/data/systemMapData";

export interface ViewportState {
  x: number;
  y: number;
  scale: number;
}

interface MapStore {
  // Viewport
  viewport: ViewportState;
  setViewport: (v: ViewportState) => void;
  resetViewport: () => void;

  // Selection
  selectedNode: SystemNode | null;
  setSelectedNode: (node: SystemNode | null) => void;

  // Hover
  hoveredNodeId: string | null;
  setHoveredNodeId: (id: string | null) => void;

  // Focus mode (which nodes are "related" to selected)
  relatedNodeIds: Set<string>;
  setRelatedNodeIds: (ids: Set<string>) => void;

  // Panel open
  isPanelOpen: boolean;
  setPanelOpen: (open: boolean) => void;

  // Action nodes: id of the L1 project node currently showing GitHub/Demo nodes
  actionNodeParentId: string | null;
  setActionNodeParentId: (id: string | null) => void;
}

const DEFAULT_VIEWPORT: ViewportState = { x: 0, y: 0, scale: 0.75 };

export const useMapStore = create<MapStore>((set) => ({
  viewport: DEFAULT_VIEWPORT,
  setViewport: (viewport) => set({ viewport }),
  resetViewport: () => set({ viewport: DEFAULT_VIEWPORT }),

  selectedNode: null,
  setSelectedNode: (node) =>
    set({ selectedNode: node, isPanelOpen: node !== null }),

  hoveredNodeId: null,
  setHoveredNodeId: (id) => set({ hoveredNodeId: id }),

  relatedNodeIds: new Set(),
  setRelatedNodeIds: (ids) => set({ relatedNodeIds: ids }),

  isPanelOpen: false,
  setPanelOpen: (open) => set({ isPanelOpen: open }),

  actionNodeParentId: null,
  setActionNodeParentId: (id) => set({ actionNodeParentId: id }),
}));

