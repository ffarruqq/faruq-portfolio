// ─── compositor.types.ts ────────────────────────────────────────────────────
// All shared TypeScript types for the BlockCompositor system.

/** The three canvas edges blocks can grow from */
export type Direction = 'top' | 'left' | 'right';

/** Whether a block grows along its X or Y axis */
export type GrowthAxis = 'x' | 'y';

/** Spatial relationship between two adjacent blocks */
export type RelativePosition = 'above' | 'below' | 'left' | 'right';

/** CSS grid placement for a single block, with pre-parsed numeric values */
export interface BlockPlacement {
  gridColumn: string; // CSS value — e.g. "1 / 3"
  gridRow: string;    // CSS value — e.g. "2 / 4"
  colStart: number;   // 1-indexed grid line
  colEnd: number;     // 1-indexed grid line
  rowStart: number;   // 1-indexed grid line
  rowEnd: number;     // 1-indexed grid line
}

/** A full bento layout definition — one of the 8 presets */
export interface Layout {
  id: number;
  gridTemplateColumns: string; // CSS value — e.g. "3fr 2fr 2fr"
  gridTemplateRows: string;    // CSS value — e.g. "3fr 3fr 2fr"
  colFrValues: number[];       // e.g. [3, 2, 2]
  rowFrValues: number[];       // e.g. [3, 3, 2]
  blocks: BlockPlacement[];    // always 5 entries
}

/** The shared edge between two adjacent blocks, from block A's perspective */
export interface SharedEdge {
  /** Where block B sits relative to block A */
  neighborPosition: RelativePosition;
  /** Normalised edge length (0–1) used for BFS priority ordering */
  normalizedLength: number;
}

/** A single entry in the adjacency map for block A, pointing to one of its neighbours */
export interface AdjacencyEntry {
  neighborIndex: number;
  edge: SharedEdge;
}

/**
 * For each block index i, an ordered list of its adjacent blocks.
 * Sorted by shared edge length descending — longest edge = highest propagation priority.
 */
export type AdjacencyMap = AdjacencyEntry[][];

/** One step in the GSAP growth sequence */
export interface PropagationStep {
  blockIndex: number;
  growthAxis: GrowthAxis;
  transformOrigin: string; // GSAP format — e.g. "50% 0%"
  startTime: number;       // Absolute position in seconds on the GSAP timeline
}
