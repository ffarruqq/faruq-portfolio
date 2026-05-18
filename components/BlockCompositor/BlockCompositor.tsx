// ─── BlockCompositor.tsx ─────────────────────────────────────────────────────
// Homepage bento compositor.
//
// On every page load:
//   • A random layout is selected from the 8 presets
//   • The 5 palette colours are shuffled across the blocks
//   • A random starting direction (top / left / right) is chosen
//   • A GSAP timeline grows each block into place via BFS propagation
//
// ⚠  IMPORTANT — SSR / hydration:
//   This component uses Math.random() on first render, which causes a
//   server/client mismatch if rendered on the server. Import it with:
//
//   import dynamic from 'next/dynamic';
//   const BlockCompositor = dynamic(
//     () => import('@/components/BlockCompositor'),
//     { ssr: false },
//   );

'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import CompositorBlock from './CompositorBlock';
import { LAYOUTS, COMPOSITOR_COLORS, COMPOSITOR_DIRECTIONS } from './compositorLayouts';
import { computePropagationOrder, shuffleArray } from './compositorUtils';
import type { Direction, Layout } from './compositor.types';

// ─── Animation constants ──────────────────────────────────────────────────────

/** Duration of each individual block's grow tween (seconds) */
const TWEEN_DURATION = 0.5;

/** Delay before the timeline starts — gives the browser a frame to paint */
const TIMELINE_DELAY = 0.15;

// ─── Component ────────────────────────────────────────────────────────────────

export default function BlockCompositor() {
  // All three values start as null/empty and are randomised in useEffect.
  // This means Math.random() only ever runs on the client — never during
  // server-side pre-rendering — which prevents the hydration mismatch.
  const [layout, setLayout] = useState<Layout | null>(null);
  const [colors, setColors] = useState<string[]>([]);
  const [direction, setDirection] = useState<Direction>('top');

  // One ref slot per block — populated by the callback ref pattern below
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  // ── Step 1: Randomise on the client only ──────────────────────────────────
  useEffect(() => {
    setLayout(LAYOUTS[Math.floor(Math.random() * LAYOUTS.length)]);
    setColors(shuffleArray([...COMPOSITOR_COLORS]));
    setDirection(
      COMPOSITOR_DIRECTIONS[
        Math.floor(Math.random() * COMPOSITOR_DIRECTIONS.length)
      ],
    );
  }, []);

  // ── Step 2: Run GSAP once layout is set ───────────────────────────────────
  useEffect(() => {
    if (!layout) return;

    const blocks = blockRefs.current.filter(
      (b): b is HTMLDivElement => b !== null,
    );

    // Guard: all blocks must be mounted before we can animate
    if (blocks.length !== layout.blocks.length) return;

    const steps = computePropagationOrder(layout, direction);

    // Initialise all blocks: scale to 0 on their growth axis, opacity to 1.
    // CompositorBlock defaults to opacity: 0 so the browser never paints the
    // final layout before GSAP is ready. Setting opacity: 1 here (while
    // scale is still 0) means the first visible frame is already the animation.
    steps.forEach(({ blockIndex, growthAxis, transformOrigin }) => {
      gsap.set(blocks[blockIndex], {
        scaleX: growthAxis === 'x' ? 0 : 1,
        scaleY: growthAxis === 'y' ? 0 : 1,
        transformOrigin,
        opacity: 1,
      });
    });

    // Build the timeline.
    // Each startTime is an absolute position in seconds derived from the BFS
    // propagation order — blocks closer to the seed start sooner.
    const tl = gsap.timeline({ delay: TIMELINE_DELAY });

    steps.forEach(({ blockIndex, startTime }) => {
      tl.to(
        blocks[blockIndex],
        {
          scaleX: 1,
          scaleY: 1,
          duration: TWEEN_DURATION,
          ease: 'power2.out',
        },
        startTime,
      );
    });

    // Release compositor layers once the animation is done
    tl.eventCallback('onComplete', () => {
      blocks.forEach((el) => gsap.set(el, { willChange: 'auto' }));
    });

    return () => {
      tl.kill();
    };
  }, [layout, direction]);

  // Render a placeholder until the client has chosen a layout.
  // This keeps the compositor area reserved on first paint so the hero
  // statement stays below the visual composition region.
  if (!layout) {
    return (
      <section
        aria-label="Visual composition"
        className="w-full overflow-hidden"
      >
        <div
          role="presentation"
          className="w-full"
          style={{ minHeight: 'clamp(140px, 30vh, 254px)' }}
        />
      </section>
    )
  }

  return (
    <section
      aria-label="Visual composition"
      className="w-full overflow-hidden"
    >
      <div
        role="presentation"
        className="w-full"
        style={{
          display: 'grid',
          gridTemplateColumns: layout.gridTemplateColumns,
          gridTemplateRows: layout.gridTemplateRows,
          // Fluid height: 30% of viewport on small screens, capped at 254px
          height: 'clamp(140px, 30vh, 254px)',
        }}
      >
        {layout.blocks.map((block, i) => (
          <CompositorBlock
            key={i}
            ref={(el) => {
              blockRefs.current[i] = el;
            }}
            placement={block}
            color={colors[i]}
          />
        ))}
      </div>
    </section>
  );
}