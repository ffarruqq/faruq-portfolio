// ─── CompositorBlock.tsx ─────────────────────────────────────────────────────
// A single rectangle in the bento grid.
//
// Purely presentational — receives its grid position and background colour as
// props. The ref is forwarded so the parent can pass it directly to GSAP.

'use client';

import { forwardRef } from 'react';
import type { BlockPlacement } from './compositor.types';

interface CompositorBlockProps {
  placement: BlockPlacement;
  color: string; // hex string from COMPOSITOR_COLORS
}

const CompositorBlock = forwardRef<HTMLDivElement, CompositorBlockProps>(
  ({ placement, color }, ref) => {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        style={{
          gridColumn: placement.gridColumn,
          gridRow: placement.gridRow,
          backgroundColor: color,
          // Starts invisible so the browser never paints the final layout
          // before GSAP has set scaleX/Y to 0. GSAP sets opacity: 1
          // immediately in gsap.set() before the timeline begins.
          opacity: 0,
          willChange: 'transform',
        }}
      />
    );
  },
);

CompositorBlock.displayName = 'CompositorBlock';

export default CompositorBlock;