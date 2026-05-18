// ─── compositorUtils.ts ─────────────────────────────────────────────────────
// Pure utility functions for the BlockCompositor animation system.
//
// Responsibilities:
//   • Compute adjacency relationships between blocks in a layout
//   • Identify "seed" blocks (those touching the starting canvas edge)
//   • Run a BFS to produce a PropagationStep[] for the GSAP timeline

import type {
  Layout,
  Direction,
  RelativePosition,
  GrowthAxis,
  SharedEdge,
  AdjacencyEntry,
  AdjacencyMap,
  PropagationStep,
} from './compositor.types';

// ─── Animation timing constants ───────────────────────────────────────────────

/** Gap in seconds between the first and second seed blocks */
const SEED_STAGGER = 0.1;

/** Gap in seconds between a trigger block's start and its triggered neighbour's start */
const PROPAGATION_STAGGER = 0.12;

// ─── FR unit helpers ─────────────────────────────────────────────────────────

/**
 * Sums fr values between two grid lines (1-indexed).
 *
 * sumFrRange([3, 2, 2], 1, 3) → 3 + 2 = 5
 * (covers the track from line 1→2 and the track from line 2→3)
 */
function sumFrRange(values: number[], fromLine: number, toLine: number): number {
  let sum = 0;
  for (let i = fromLine - 1; i < toLine - 1; i++) {
    if (i >= 0 && i < values.length) sum += values[i];
  }
  return sum;
}

function totalFr(values: number[]): number {
  return values.reduce((acc, v) => acc + v, 0);
}

/**
 * Returns block area in raw fr² units (colSpanFr × rowSpanFr).
 * Used to rank seed blocks — the dominant (largest) block animates first.
 */
function getBlockAreaFr(blockIndex: number, layout: Layout): number {
  const block = layout.blocks[blockIndex];
  const colSpan = sumFrRange(layout.colFrValues, block.colStart, block.colEnd);
  const rowSpan = sumFrRange(layout.rowFrValues, block.rowStart, block.rowEnd);
  return colSpan * rowSpan;
}

// ─── Adjacency detection ─────────────────────────────────────────────────────

/**
 * Checks whether block A and block B share an edge and, if so, returns the
 * edge descriptor from A's perspective.
 *
 * Shared vertical edge   → blocks are side-by-side  (left / right)
 * Shared horizontal edge → blocks are stacked        (above / below)
 *
 * The normalizedLength is the overlapping edge length as a fraction of the
 * total fr on that axis, used for BFS priority sorting.
 */
function getSharedEdge(
  aIndex: number,
  bIndex: number,
  layout: Layout,
): SharedEdge | null {
  const a = layout.blocks[aIndex];
  const b = layout.blocks[bIndex];
  const totalColFrValue = totalFr(layout.colFrValues);
  const totalRowFrValue = totalFr(layout.rowFrValues);

  // B is to the RIGHT of A — shared vertical edge
  if (a.colEnd === b.colStart) {
    const rowOverlapStart = Math.max(a.rowStart, b.rowStart);
    const rowOverlapEnd   = Math.min(a.rowEnd,   b.rowEnd);
    if (rowOverlapEnd > rowOverlapStart) {
      const len = sumFrRange(layout.rowFrValues, rowOverlapStart, rowOverlapEnd);
      return { neighborPosition: 'right', normalizedLength: len / totalRowFrValue };
    }
  }

  // B is to the LEFT of A — shared vertical edge
  if (b.colEnd === a.colStart) {
    const rowOverlapStart = Math.max(a.rowStart, b.rowStart);
    const rowOverlapEnd   = Math.min(a.rowEnd,   b.rowEnd);
    if (rowOverlapEnd > rowOverlapStart) {
      const len = sumFrRange(layout.rowFrValues, rowOverlapStart, rowOverlapEnd);
      return { neighborPosition: 'left', normalizedLength: len / totalRowFrValue };
    }
  }

  // B is BELOW A — shared horizontal edge
  if (a.rowEnd === b.rowStart) {
    const colOverlapStart = Math.max(a.colStart, b.colStart);
    const colOverlapEnd   = Math.min(a.colEnd,   b.colEnd);
    if (colOverlapEnd > colOverlapStart) {
      const len = sumFrRange(layout.colFrValues, colOverlapStart, colOverlapEnd);
      return { neighborPosition: 'below', normalizedLength: len / totalColFrValue };
    }
  }

  // B is ABOVE A — shared horizontal edge
  if (b.rowEnd === a.rowStart) {
    const colOverlapStart = Math.max(a.colStart, b.colStart);
    const colOverlapEnd   = Math.min(a.colEnd,   b.colEnd);
    if (colOverlapEnd > colOverlapStart) {
      const len = sumFrRange(layout.colFrValues, colOverlapStart, colOverlapEnd);
      return { neighborPosition: 'above', normalizedLength: len / totalColFrValue };
    }
  }

  return null;
}

/**
 * Builds a full adjacency map for a layout.
 * Each block's neighbour list is sorted longest-shared-edge first (BFS priority).
 */
export function computeAdjacencyMap(layout: Layout): AdjacencyMap {
  const n = layout.blocks.length;
  const map: AdjacencyMap = Array.from({ length: n }, () => []);

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const edge = getSharedEdge(i, j, layout);
      if (edge) map[i].push({ neighborIndex: j, edge } as AdjacencyEntry);
    }
    map[i].sort((a, b) => b.edge.normalizedLength - a.edge.normalizedLength);
  }

  return map;
}

// ─── Seed identification ──────────────────────────────────────────────────────

/**
 * Returns indices of all blocks that touch the starting canvas edge
 * for the chosen direction.
 *
 * 'top'   → blocks where rowStart === 1
 * 'left'  → blocks where colStart === 1
 * 'right' → blocks where colEnd   === (number of columns + 1)
 */
function getSeeds(layout: Layout, direction: Direction): number[] {
  const totalCols = layout.colFrValues.length;

  return layout.blocks.reduce<number[]>((seeds, block, i) => {
    const isSeed =
      (direction === 'top'   && block.rowStart === 1) ||
      (direction === 'left'  && block.colStart === 1) ||
      (direction === 'right' && block.colEnd   === totalCols + 1);

    if (isSeed) seeds.push(i);
    return seeds;
  }, []);
}

// ─── Growth direction resolution ─────────────────────────────────────────────

/**
 * Reverses a relative position — converts A's view of B into B's view of A.
 *
 * If B is to the 'right' of A, then A is to the 'left' of B.
 */
function reversePosition(pos: RelativePosition): RelativePosition {
  const map: Record<RelativePosition, RelativePosition> = {
    above: 'below',
    below: 'above',
    left:  'right',
    right: 'left',
  };
  return map[pos];
}

/**
 * Resolves GSAP scale axis and transformOrigin for a given block.
 *
 * Seeds grow from the global canvas edge.
 * Non-seeds grow from the shared edge with their triggering neighbour (Option B).
 *
 * triggerPosition is the position of the trigger block RELATIVE TO the
 * current block — i.e. the side from which the growth originates.
 */
function getGrowthParams(
  globalDirection: Direction,
  triggerPosition: RelativePosition | null,
): { growthAxis: GrowthAxis; transformOrigin: string } {
  if (triggerPosition === null) {
    // Seed block — grow from the global direction's canvas edge
    switch (globalDirection) {
      case 'top':   return { growthAxis: 'y', transformOrigin: '50% 0%'   };
      case 'left':  return { growthAxis: 'x', transformOrigin: '0% 50%'   };
      case 'right': return { growthAxis: 'x', transformOrigin: '100% 50%' };
    }
  }

  // Non-seed — grow from the shared edge with the triggering neighbour
  switch (triggerPosition) {
    case 'above': return { growthAxis: 'y', transformOrigin: '50% 0%'   }; // trigger above → grow from top
    case 'below': return { growthAxis: 'y', transformOrigin: '50% 100%' }; // trigger below → grow from bottom
    case 'left':  return { growthAxis: 'x', transformOrigin: '0% 50%'   }; // trigger left  → grow from left
    case 'right': return { growthAxis: 'x', transformOrigin: '100% 50%' }; // trigger right → grow from right
  }
}

// ─── BFS propagation ─────────────────────────────────────────────────────────

/**
 * Runs a BFS from seed blocks outward through the adjacency graph and returns
 * an ordered PropagationStep[] ready to be fed into a GSAP timeline.
 *
 * Ordering rules:
 *   1. Seeds — sorted by area (dominant / largest block goes first)
 *   2. Co-seeds — staggered by SEED_STAGGER
 *   3. Triggered neighbours — added in longest-shared-edge-first order
 *   4. Each triggered block starts PROPAGATION_STAGGER after its trigger started
 *
 * Growth axis and transformOrigin are derived per block from the shared edge
 * with its triggering neighbour (Option B — local axis).
 */
export function computePropagationOrder(
  layout: Layout,
  direction: Direction,
): PropagationStep[] {
  const adj = computeAdjacencyMap(layout);

  // Identify and rank seeds: dominant block first
  const seeds = getSeeds(layout, direction).sort(
    (a, b) => getBlockAreaFr(b, layout) - getBlockAreaFr(a, layout),
  );

  const steps: PropagationStep[] = [];
  const visited = new Set<number>();

  const queue: Array<{
    blockIndex: number;
    startTime: number;
    triggerPosition: RelativePosition | null;
  }> = [];

  // Initialise queue with seeds
  seeds.forEach((seedIndex, i) => {
    visited.add(seedIndex);
    queue.push({
      blockIndex: seedIndex,
      startTime: i * SEED_STAGGER,
      triggerPosition: null,
    });
  });

  // BFS
  while (queue.length > 0) {
    const current = queue.shift()!;
    const { blockIndex, startTime, triggerPosition } = current;

    const { growthAxis, transformOrigin } = getGrowthParams(direction, triggerPosition);
    steps.push({ blockIndex, growthAxis, transformOrigin, startTime });

    // Enqueue unvisited neighbours, longest shared edge first (already sorted in adj map)
    for (const { neighborIndex, edge } of adj[blockIndex]) {
      if (!visited.has(neighborIndex)) {
        visited.add(neighborIndex);
        queue.push({
          blockIndex: neighborIndex,
          startTime: startTime + PROPAGATION_STAGGER,
          // The neighbour sees the current block on the reverse side of the edge
          triggerPosition: reversePosition(edge.neighborPosition),
        });
      }
    }
  }

  // Safety net: any block unreachable via BFS appends at the end
  layout.blocks.forEach((_, i) => {
    if (!visited.has(i)) {
      const { growthAxis, transformOrigin } = getGrowthParams(direction, null);
      const lastTime = steps.length > 0
        ? steps[steps.length - 1].startTime + PROPAGATION_STAGGER
        : 0;
      steps.push({ blockIndex: i, growthAxis, transformOrigin, startTime: lastTime });
    }
  });

  return steps;
}

// ─── Utilities ────────────────────────────────────────────────────────────────

/** Fisher-Yates in-place shuffle — returns a new shuffled copy of the array */
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
