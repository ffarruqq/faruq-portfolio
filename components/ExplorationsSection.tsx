"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"                     // ← CHANGED: was no Image import
import gsap from "gsap"

// ─── Types ────────────────────────────────────────────────────────────────────

type CellSize = "small" | "large" | "equal"
type MediaType = "image" | "video"

interface CellData {
  id: string
  caption: string
  alt?: string
  mediaType: MediaType
  src?: string
  size: CellSize
  objectPosition?: string                          // ← CHANGED: new optional prop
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
 * src: path from /public onward — e.g. "/explorations/brand-identity.jpg"
 * objectPosition: overrides the default "center" crop anchor per cell.
 *   Use when the image subject sits near an edge that the hover crop would cut.
 *   Accepts any valid CSS object-position value: "top", "bottom", "center",
 *   "30% 20%", etc.
 */
const COLUMNS: CellData[][] = [
  [
    {
      id: "c1r1",
      caption: "Yoga website design(2026)",
      alt: "Yoga website design exploration created in 2026 for a puppy yoga brand.",
      mediaType: "video",
      src: "/explorations/Pawpy-yoga.mp4",
      size: "small",
      // objectPosition: "top",                    // ← uncomment if subject is near top
    },
    {
      id: "c1r2",
      caption: "Brand promotion flyer(2025)",
      alt: "Brand promotion flyer design for a pastry brand created in 2025 as part of the brands design assets.",
      mediaType: "image",
      src: "/explorations/Pastry palace flyer.png",
      size: "large",
    },
  ],
  [
    {
      id: "c2r1",
      caption: "Brand social poster(2026)",
      alt: "Brand social media poster design for a pastry brand created in 2026 as part of the brand catalogue for weekly product offerings.",
      mediaType: "image",
      src: "/explorations/POTW Feb.png",
      size: "large",
    },
    {
      id: "c2r2",
      caption: "Agency website design(2022)",
      alt: "Agency website design for a tech startup created in 2022.",
      mediaType: "video",
      src: "/explorations/techminte-website.mp4",
      size: "small",
    },
  ],
  [
    {
      id: "c3r1",
      caption: "Social media brand poster(2026)",
      alt: "Social media brand poster design for a pastry brand created in 2026 as part of the brand catalogue for weekly product offerings.",
      mediaType: "image",
      src: "/explorations/POTW 56.png",
      size: "equal",
    },
    {
      id: "c3r2",
      caption: "Social media design(2026)",
      alt: "Social media design exploration for a logistics brand created in 2026 as part of a design task.",
      mediaType: "image",
      src: "/explorations/Fembol concept.png",
      size: "equal",
    },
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
  const figureRef  = useRef<HTMLElement>(null)
  const mediaRef   = useRef<HTMLDivElement>(null)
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
          position: relative is required for Next.js <Image fill> to work —
          the Image component renders as position: absolute internally and
          sizes itself to fill the nearest relative ancestor.

          will-change: height tells the browser to promote this element to its
          own compositing layer ahead of the GSAP height animation, preventing
          repaints on sibling elements and keeping the animation smooth.

          overflow: hidden clips the image to the cell boundary and rounded
          corners, separate from the figure wrapper so the caption can escape.
      ──────────────────────────────────────────────────────────────────────── */}
      <div
        ref={mediaRef}
        className="w-full overflow-hidden bg-neutral-200 p-3"
        style={{
          position: "relative",                    // ← CHANGED: required for Image fill
          height: h.full,
          borderRadius: BORDER_RADIUS,
          willChange: "height",                    // ← CHANGED: smooth GSAP animation
        }}
      >
        {/* ── Image ── */}
        {cell.src && cell.mediaType === "image" && (
          <Image
            fill                                   // ← CHANGED: replaces w-full h-full
            src={cell.src}
            alt={cell.alt ?? cell.caption}
            className="object-contain"
            style={{
              objectPosition: cell.objectPosition ?? "center", // ← CHANGED: per-cell crop anchor
            }}
          />
        )}

        {/* ── Video ── */}
        {cell.src && cell.mediaType === "video" && (
          <video
            src={cell.src}
            className="w-full h-full object-contain"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"                     // ← CHANGED: fetches dimensions + first
                                                   //   frame without downloading full file.
                                                   //   Use preload="none" to defer entirely
                                                   //   if load performance is a concern.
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
          font-inter-14 text-neutral-400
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
