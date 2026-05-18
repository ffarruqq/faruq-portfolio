'use client'

import type { MouseEvent as ReactMouseEvent } from 'react' //import MouseEvent type using an alias to avoid conflict with native MouseEvent
import { useEffect, useRef, useState } from 'react'
import { ChevronSelectorVertical } from '@untitledui-pro/icons/line'
import type { SectionLink } from './CaseStudyLayout'

// ─── TYPES ────────────────────────────────────────────────────────────────────

interface SidebarProps {
  sections: SectionLink[]
  activeId: string
  isMobile?: boolean
}

function scrollToSection(
  event: ReactMouseEvent<HTMLAnchorElement>,  //use aliased ReactMouseEvent type here
  sectionId: string,
  afterScroll?: () => void
) {
  const target = document.getElementById(sectionId)
  if (!target) return

  event.preventDefault()
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  window.history.pushState(null, '', `#${sectionId}`)
  afterScroll?.()
}

// ─── SHARED LINK STYLES ───────────────────────────────────────────────────────

function linkClass(isActive: boolean): string {
  return [
    'block font-inter-14 font-medium transition-colors duration-150 leading-relaxed',
    isActive
      ? 'text-[#212121]'
      : 'text-[#AAAAAA] hover:text-[#212121]', // ← update inactive colour here
  ].join(' ')
}

// ─── CHEVRON ICON (up / down) ─────────────────────────────────────────────────

// ─── DESKTOP SIDEBAR ──────────────────────────────────────────────────────────

/**
 * Sticky sidebar rendered in the 244px column on lg+ screens.
 *
 * SIDEBAR_TOP_PADDING controls the gap between the viewport top
 * and the first nav link. Update the Tailwind class here to adjust.
 */
function DesktopSidebar({ sections, activeId }: Omit<SidebarProps, 'isMobile'>) {
  // ↓ Edit this class to change the top padding (currently 80px)
  const SIDEBAR_TOP_PADDING = 'pt-20'

  return (
    <aside
      className={`sticky top-0 self-start ${SIDEBAR_TOP_PADDING}`}
      aria-label="Case study navigation"
    >
      <nav>
        <ol className="space-y-2">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={(event) => scrollToSection(event, section.id)}
                className={linkClass(activeId === section.id)}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </aside>
  )
}

// ─── MOBILE FLOATING PILL ─────────────────────────────────────────────────────

/**
 * A small pill fixed to the left of the screen at ~38vh.
 * Expands on click to reveal section links. Collapses on outside click.
 *
 * Collapsed:  24 × 40px, border-radius 32px, white with shadow
 * Expanded:   220px wide, height auto-calculated from section count
 *
 * The top-left corner stays fixed during animation — the pill
 * grows rightward and downward from that anchor point.
 *
 * PILL_TOP controls the vertical position in the viewport.
 * Update it if you want it higher or lower.
 */
function MobileSidebar({ sections, activeId }: Omit<SidebarProps, 'isMobile'>) {
  const [isOpen, setIsOpen] = useState(false)
  const pillRef = useRef<HTMLDivElement>(null)

  // ↓ Edit this to shift the pill's vertical position
  const PILL_TOP = '38vh'

  // Approximate expanded height: 24px top + 24px bottom + (n × 28px per link)
  const expandedHeight = 48 + sections.length * 28

  // ── Close on outside click ───────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (pillRef.current && !pillRef.current.contains(e.target as Node)) { // This now correctly defaults to the native DOM MouseEvent
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // ── Styles driven by open/closed state ──────────────────────────────────
  const pillDimensions: React.CSSProperties = isOpen
    ? {
        width: '220px',
        height: `${expandedHeight}px`,
        borderRadius: '16px',
      }
    : {
        width: '24px',
        height: '40px',
        borderRadius: '32px',
      }

  return (
    <div
      ref={pillRef}
      role="navigation"
      aria-label="Case study navigation"
      className="fixed z-50 bg-white overflow-hidden"
      style={{
        // Aligned to the content's left margin (matches px-4 on mobile)
        left: '16px',
        top: PILL_TOP,
        boxShadow:
          '0 4px 16px rgba(0,0,0,0.10), 0 1px 4px rgba(0,0,0,0.06)',
        // Geometry transitions — pill grows from its top-left corner
        transition: [
          'width 320ms cubic-bezier(0.4, 0, 0.2, 1)',
          'height 360ms cubic-bezier(0.4, 0, 0.2, 1)',
          'border-radius 320ms ease',
        ].join(', '),
        ...pillDimensions,
      }}
      onClick={() => !isOpen && setIsOpen(true)}
    >

      {/* Chevron icon — visible only when collapsed */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{
          opacity: isOpen ? 0 : 1,
          transition: isOpen
            ? 'opacity 80ms ease'
            : 'opacity 150ms ease 260ms', // fade in after pill has shrunk back
        }}
      >
        <ChevronSelectorVertical
          size={16}
          color="#212121"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </div>

      {/* Expanded nav links — visible only when open */}
      <div
        className="absolute inset-0 p-6"
        style={{
          opacity: isOpen ? 1 : 0,
          transition: isOpen
            ? 'opacity 180ms ease 280ms' // fade in after pill has expanded
            : 'opacity 80ms ease',
          pointerEvents: isOpen ? 'auto' : 'none',
        }}
      >
        <ol className="space-y-2">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={(event) => scrollToSection(event, section.id, () => setIsOpen(false))}
                className={linkClass(activeId === section.id)}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ol>
      </div>

    </div>
  )
}

// ─── EXPORT ───────────────────────────────────────────────────────────────────

export default function CaseStudySidebar({ sections, activeId, isMobile }: SidebarProps) {
  if (isMobile) {
    return <MobileSidebar sections={sections} activeId={activeId} />
  }
  return <DesktopSidebar sections={sections} activeId={activeId} />
}
