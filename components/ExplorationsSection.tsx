"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"

// ─── Types ────────────────────────────────────────────────────────────────────

type CellSize = "small" | "large" | "equal"
type MediaType = "image" | "video"

interface CellData {
  id: string
  caption: string
  mediaType: MediaType
  src?: string
  size: CellSize
}

// ─── Constants ────────────────────────────────────────────────────────────────

/**
 * Full and reduced heights per cell size.
 * Reduced height = full - 20px. The freed 20px + 16px gap = 36px of space
 * for the caption (21px tall) with ~15px breathing room to the next cell.
 *
 * "equal" cells live in column 3 (grid-template-rows: 1fr 1fr).
 * (689 - 16) / 2 = 336.5px → hardcoded as 336px. Imperceptible difference.
 */
const HEIGHTS: Record<CellSize, { full: number; reduced: number }> = {
  small: { full: 240, reduced: 220 },
  large: { full: 433, reduced: 413 },
  equal: { full: 336, reduced: 316 },
}

/**
 * Gap between the reduced cell's bottom edge and the caption top.
 * 6px keeps caption close enough to read as belonging to the cell,
 * while leaving ~9px of breathing room before the next cell.
 */
const CAPTION_GAP = 6 // px

/** Matches the design spec: rounded but not pill-shaped. */
const BORDER_RADIUS = 8 // px

// ─── Column data ──────────────────────────────────────────────────────────────

/**
 * Replace `src` values with real paths when content is ready.
 * `mediaType` controls whether an <img> or <video> is rendered.
 * Captions are intentionally short (single line, font-inter-14) to avoid
 * overflow — enforce this at the content level.
 */
const COLUMNS: CellData[][] = [
  [
    { id: "c1r1", caption: "Brand identity exploration", mediaType: "image", size: "small" },
    { id: "c1r2", caption: "Typography system study", mediaType: "image", size: "large" },
  ],
  [
    { id: "c2r1", caption: "Motion design reel", mediaType: "video", size: "large" },
    { id: "c2r2", caption: "Colour palette research", mediaType: "image", size: "small" },
  ],
  [
    { id: "c3r1", caption: "Layout grid experiments", mediaType: "image", size: "equal" },
    { id: "c3r2", caption: "Icon set design", mediaType: "image", size: "equal" },
  ],
]

/**
 * Column 1: short top, tall bottom (240 + 16 + 433 = 689)
 * Column 2: tall top, short bottom (433 + 16 + 240 = 689)
 * Column 3: two equal rows — 1fr 1fr distributes (689 - 16) / 2 ≈ 336.5px each
 */
const COLUMN_TEMPLATE_ROWS: string[] = [
  "240px 433px",
  "433px 240px",
  "1fr 1fr",
]

// ─── BentoCell ────────────────────────────────────────────────────────────────

function BentoCell({ cell }: { cell: CellData }) {
  const figureRef = useRef<HTMLElement>(null)
  const mediaRef  = useRef<HTMLDivElement>(null)
  const captionRef = useRef<HTMLElement>(null)

  const h = HEIGHTS[cell.size]

  /**
   * captionTop is the distance from the figure's top edge to the caption top.
   * It equals the reduced media height + the 6px gap, and is fixed in CSS
   * so no runtime measurement is needed.
   *
   * Example (small cell): 220 + 6 = 226px
   * The next cell starts at 256px (240 + 16), so the caption at 226–247px
   * has ~9px clearance before the next cell.
   */
  const captionTop = h.reduced + CAPTION_GAP

  useEffect(() => {
      const mm = gsap.matchMedia()

      // ── Hover-capable devices (desktop/laptop) ──────────────────────────────
      mm.add("(hover: hover)", () => {
        const figure  = figureRef.current
        const media   = mediaRef.current
        const caption = captionRef.current
        if (!figure || !media || !caption) return

        // Default state: full height cell, caption invisible
        gsap.set(media,   { height: h.full })
        gsap.set(caption, { opacity: 0, y: 4 })

        const onEnter = () => {
          // 1. Media wrapper retreats upward
          gsap.to(media, {
            height: h.reduced,
            duration: 0.3,
            ease: "power2.out",
          })
          // 2. Caption surfaces slightly after the retreat begins
          gsap.to(caption, {
            opacity: 1,
            y: 0,
            duration: 0.22,
            ease: "power2.out",
            delay: 0.08,
          })
        }

        const onLeave = () => {
          // Dismiss is snappier than reveal so the cell feels responsive
          gsap.to(media, {
            height: h.full,
            duration: 0.2,
            ease: "power2.out",
          })
          gsap.to(caption, {
            opacity: 0,
            y: 2,
            duration: 0.15,
            ease: "power2.in",
          })
        }

        figure.addEventListener("mouseenter", onEnter)
        figure.addEventListener("mouseleave", onLeave)

        return () => {
          figure.removeEventListener("mouseenter", onEnter)
          figure.removeEventListener("mouseleave", onLeave)
        }
      })

      // ── Touch devices ────────────────────────────────────────────────────────
      // Cells exist at their reduced height permanently.
      // Captions are always visible — no animation, no interaction.
      mm.add("(hover: none)", () => {
        const media   = mediaRef.current
        const caption = captionRef.current
        if (!media || !caption) return

        gsap.set(media,   { height: h.reduced })
        gsap.set(caption, { opacity: 1, y: 0 })
      })

      // mm.revert() kills all matchMedia conditions and cleans up event
      // listeners registered inside them — equivalent to useGSAP's automatic
      // cleanup, just called manually here.
      return () => mm.revert()
  }, [])

  return (
    <figure
      ref={figureRef as React.RefObject<HTMLElement>}
      className="relative m-0"
      // overflow: visible lets the absolutely positioned caption
      // escape below the figure boundary without being clipped.
      style={{ overflow: "visible" }}
    >
      {/* ── Visual cell ─────────────────────────────────────────────────────────
          This div IS the visible cell. It holds overflow: hidden for image
          cropping and border-radius for rounded corners — separate from the
          figure wrapper so the caption can escape freely below.
      ──────────────────────────────────────────────────────────────────────── */}
      <div
        ref={mediaRef}
        className="w-full overflow-hidden bg-neutral-200"
        style={{
          height: h.full,
          borderRadius: BORDER_RADIUS,
        }}
      >
        {cell.src && cell.mediaType === "image" && (
          <img
            src={cell.src}
            alt={cell.caption}
            className="w-full h-full object-cover"
          />
        )}
        {cell.src && cell.mediaType === "video" && (
          <video
            src={cell.src}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
          />
        )}
      </div>

      {/* ── Caption ─────────────────────────────────────────────────────────────
          Sits outside the visual cell on the page background.
          Position is fixed at (reduced height + 6px gap) from the figure top —
          always at its landing position, faded in/out by GSAP on hover.

          whitespace-nowrap + text-ellipsis guards against long copy breaking
          the layout. Keep captions short at the content level as a first line
          of defence.
      ──────────────────────────────────────────────────────────────────────── */}
      <figcaption
        ref={captionRef as React.RefObject<HTMLElement>}
        className="
          absolute left-0 w-full
          font-inter-14 text-neutral-600
          whitespace-nowrap overflow-hidden text-ellipsis
        "
        style={{ top: captionTop }}
      >
        {cell.caption}
      </figcaption>
    </figure>
  )
}

// ─── ExplorationsSection ──────────────────────────────────────────────────────

export default function ExplorationsSection() {
  return (
    <section aria-label="Project explorations and side work">
      {/*
        Scroll container
        ─────────────────
        - Left padding anchors the grid's left edge to the page margin at
          each breakpoint, matching the site-wide wrapper convention.
        - No right padding: the grid overflows rightward on smaller viewports,
          users scroll horizontally to reveal the clipped columns.
        - pb-6 (24px from the spacing scale): bottom padding provides clearance
          for captions on bottom-row cells, which extend ~7px below the 689px
          grid boundary. 24px gives ~17px of breathing room — enough to feel
          intentional without creating a confusing gap below the section.
        - NOTE: overflow-x: auto forces overflow-y to auto as well (CSS spec).
          The pb-6 ensures bottom-row captions remain within the scroll
          container's bounds and are not silently clipped.
      */}
      <div className="
        w-full
        overflow-x-auto 
        mx-auto 
        max-w-[1440px] 
        pl-4 sm:pl-8 lg:pl-[120px] 
        pr-4 sm:pr-8 lg:pr-[120px] 
        pb-25 pt-10">

        {/*
          Bento grid
          ──────────
          Fixed at 1200px wide, 689px tall.
          Three equal-width flex columns, each containing a 2-row CSS grid.
          The flex gap provides the horizontal gutter between columns.
        */}
        <div className="w-[1200px] h-[689px] flex gap-4">

          {COLUMNS.map((column, colIndex) => (
            /*
              Column wrapper
              ──────────────
              display: grid with explicit row heights:
                Col 1 → "240px 433px"  (short top, tall bottom)
                Col 2 → "433px 240px"  (tall top, short bottom)
                Col 3 → "1fr 1fr"      (two equal rows, ~336.5px each)

              overflow: visible (default, stated explicitly) is required so
              absolutely positioned captions can escape below each cell.
            */
            <div
              key={colIndex}
              className="flex-1 grid gap-4"
              style={{ gridTemplateRows: COLUMN_TEMPLATE_ROWS[colIndex] }}
            >
              {column.map((cell) => (
                <BentoCell key={cell.id} cell={cell} />
              ))}
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}