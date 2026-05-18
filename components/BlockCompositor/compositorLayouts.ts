// ─── compositorLayouts.ts ───────────────────────────────────────────────────
// Defines the 8 bento layout presets and shared palette constants.
//
// Each layout uses a 3-column × 3-row CSS grid. Block tuples are:
//   [colStart, colEnd, rowStart, rowEnd] — all 1-indexed grid lines.
//
// Every layout is verified: each row is fully covered, no gaps, no overlaps.

import type { Layout } from './compositor.types';

// ─── Palette ─────────────────────────────────────────────────────────────────

export const COMPOSITOR_COLORS: string[] = [
  '#F4F1E9', // sand / cream     (lightest)
  '#BFB5BB', // muted mauve
  '#D0C9C1', // warm grey
  '#CEB9B2', // dusty rose
  '#EEE0D7', // soft blush       (second lightest)
];

export const COMPOSITOR_DIRECTIONS = ['top', 'left', 'right'] as const;

// ─── Layout factory ──────────────────────────────────────────────────────────

function makeLayout(
  id: number,
  colsFr: string,
  rowsFr: string,
  colFrValues: number[],
  rowFrValues: number[],
  blockTuples: [number, number, number, number][],
): Layout {
  return {
    id,
    gridTemplateColumns: colsFr,
    gridTemplateRows: rowsFr,
    colFrValues,
    rowFrValues,
    blocks: blockTuples.map(([colStart, colEnd, rowStart, rowEnd]) => ({
      gridColumn: `${colStart} / ${colEnd}`,
      gridRow: `${rowStart} / ${rowEnd}`,
      colStart,
      colEnd,
      rowStart,
      rowEnd,
    })),
  };
}

// ─── Presets ─────────────────────────────────────────────────────────────────

export const LAYOUTS: Layout[] = [
  // ── 1: Bottom strip ─────────────────────────────────────────────────────
  // Row 1: [  A  ][  B  B  ]
  // Row 2: [  A  ][ C ][ D ]
  // Row 3: [  E  E  ][  D  ]
  makeLayout(1, '3fr 2fr 2fr', '3fr 3fr 2fr', [3, 2, 2], [3, 3, 2], [
    [1, 2, 1, 3], // A — left tall
    [2, 4, 1, 2], // B — top-right wide
    [2, 3, 2, 3], // C — mid centre
    [3, 4, 2, 4], // D — right bottom tall
    [1, 3, 3, 4], // E — bottom-left wide
  ]),

  // ── 2: Left pillar ──────────────────────────────────────────────────────
  // Row 1: [ A ][ B  B  ]
  // Row 2: [ A ][ C ][ D ]
  // Row 3: [ A ][ E ][ D ]
  makeLayout(2, '2fr 2fr 3fr', '2fr 2fr 2fr', [2, 2, 3], [2, 2, 2], [
    [1, 2, 1, 4], // A — full-height left pillar
    [2, 4, 1, 2], // B — top-right wide
    [2, 3, 2, 3], // C — mid centre
    [3, 4, 2, 4], // D — right bottom tall
    [2, 3, 3, 4], // E — bottom centre
  ]),

  // ── 3: Top strip ────────────────────────────────────────────────────────
  // Row 1: [    A    A    A    ]
  // Row 2: [ B ][ C  C  ]
  // Row 3: [ B ][ D ][ E ]
  makeLayout(3, '2fr 3fr 2fr', '2fr 3fr 3fr', [2, 3, 2], [2, 3, 3], [
    [1, 4, 1, 2], // A — full-width top strip
    [1, 2, 2, 4], // B — left bottom tall
    [2, 4, 2, 3], // C — mid-right wide
    [2, 3, 3, 4], // D — bottom centre
    [3, 4, 3, 4], // E — bottom right
  ]),

  // ── 4: Centre column ────────────────────────────────────────────────────
  // Row 1: [ A ][ B ][ C ]
  // Row 2: [ A ][ D ][ C ]
  // Row 3: [ A ][ D ][ E ]
  makeLayout(4, '2fr 3fr 2fr', '2fr 3fr 2fr', [2, 3, 2], [2, 3, 2], [
    [1, 2, 1, 4], // A — full-height left pillar
    [2, 3, 1, 2], // B — top centre
    [3, 4, 1, 3], // C — right top tall
    [2, 3, 2, 4], // D — centre bottom tall
    [3, 4, 3, 4], // E — bottom right
  ]),

  // ── 5: Staircase NW → SE ────────────────────────────────────────────────
  // Row 1: [  A  A  ][ B ]
  // Row 2: [ C ][ D ][ B ]
  // Row 3: [ C ][  E  E  ]
  makeLayout(5, '3fr 2fr 2fr', '2fr 2fr 3fr', [3, 2, 2], [2, 2, 3], [
    [1, 3, 1, 2], // A — top-left wide
    [3, 4, 1, 3], // B — right top tall
    [1, 2, 2, 4], // C — left bottom tall
    [2, 3, 2, 3], // D — mid centre
    [2, 4, 3, 4], // E — bottom-right wide
  ]),

  // ── 6: Staircase NE → SW ────────────────────────────────────────────────
  // Row 1: [ B ][  A  A  ]
  // Row 2: [ B ][ C ][ D ]
  // Row 3: [  E  E  ][ D ]
  makeLayout(6, '2fr 2fr 3fr', '3fr 2fr 2fr', [2, 2, 3], [3, 2, 2], [
    [2, 4, 1, 2], // A — top-right wide
    [1, 2, 1, 3], // B — left top tall
    [2, 3, 2, 3], // C — mid centre
    [3, 4, 2, 4], // D — right bottom tall
    [1, 3, 3, 4], // E — bottom-left wide
  ]),

  // ── 7: Right pillar ─────────────────────────────────────────────────────
  // Row 1: [  A  A  ][ B ]
  // Row 2: [ C ][ D ][ B ]
  // Row 3: [ E ][ D ][ B ]
  makeLayout(7, '2fr 3fr 2fr', '3fr 2fr 2fr', [2, 3, 2], [3, 2, 2], [
    [1, 3, 1, 2], // A — top-left wide
    [3, 4, 1, 4], // B — full-height right pillar
    [1, 2, 2, 3], // C — mid left
    [2, 3, 2, 4], // D — centre bottom tall
    [1, 2, 3, 4], // E — bottom left
  ]),

  // ── 8: Scattered ────────────────────────────────────────────────────────
  // Row 1: [ A ][  B  B  ]
  // Row 2: [  C  C  ][ D ]
  // Row 3: [  E  E  ][ D ]
  makeLayout(8, '2fr 3fr 2fr', '3fr 2fr 3fr', [2, 3, 2], [3, 2, 3], [
    [1, 2, 1, 2], // A — top left
    [2, 4, 1, 2], // B — top-right wide
    [1, 3, 2, 3], // C — mid-left wide
    [3, 4, 2, 4], // D — right bottom tall
    [1, 3, 3, 4], // E — bottom-left wide
  ]),
];
