// components/ui/FlowLink.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Reusable flow animation link — dual-layer sliding text on hover/focus.
//
// Structure per link:
//   <a> (overflow-hidden, fixed height = font-size × line-height)
//     <span> Layer 1: visible at rest → exits upward on hover
//     <span> Layer 2: hidden below   → rises into view on hover
//
// Fixed heights:
//   Mobile  → 16px × 1.5 = 24px  →  h-[24px]
//   Desktop → 20px × 1.5 = 30px  →  md:h-[30px]
//
// Easing: ease-flow (cubic-bezier(0.76, 0, 0.24, 1)) — defined in tailwind.config.ts
// ─────────────────────────────────────────────────────────────────────────────

import Link from 'next/link'
import { ArrowUpRight } from '@untitledui-pro/icons/line'

interface FlowLinkProps {
  href: string
  children: React.ReactNode
  withIcon?: boolean   // renders the ↗ arrow — used only on the contact CTA
  external?: boolean   // forces target="_blank"; auto-detected for http/https hrefs
}

export default function FlowLink({
  href,
  children,
  withIcon = false,
  external = false,
}: FlowLinkProps) {

  // Open http/https links in a new tab; mailto: stays in same context
  const isNewTab = external || href.startsWith('http')
  const externalProps = isNewTab
    ? { target: '_blank' as const, rel: 'noopener noreferrer' }
    : {}

  return (
    <Link
      href={href}
      {...externalProps}
      className="
        group inline-flex items-center gap-1
        font-[family-name:var(--font-inter-tight)]
        text-base leading-[1.5] font-medium
        text-[#1a1a1a] hover:text-[#6D5764]
        transition-colors duration-300 ease-in-out
      "
    >
      {/* ── Flow text container ─────────────────────────────────────────────
          overflow-hidden clips both layers; fixed height prevents layout shift
          as layers translate in/out of view.
      ──────────────────────────────────────────────────────────────────────── */}
      <span className="relative overflow-hidden block h-[24px]">

        {/* Layer 1 — visible at rest, slides up on hover */}
        <span className="
          block
          translate-y-0 group-hover:-translate-y-full
          transition-transform duration-300 ease-in-out
          will-change-transform
        ">
          {children}
        </span>

        {/* Layer 2 — hidden below at rest, rises up on hover */}
        {/* aria-hidden: screen readers should not read the label twice */}
        <span
          aria-hidden="true"
          className="
            block absolute inset-0
            translate-y-full group-hover:translate-y-0
            transition-transform duration-300 ease-in-out
            will-change-transform
          "
        >
          {children}
        </span>

      </span>

      {/* ── Optional arrow icon (contact CTA only) ───────────────────────────
          Nudges 2px diagonally on hover — echoes the arrow direction without
          competing with the text flow animation.
      ──────────────────────────────────────────────────────────────────────── */}
      {withIcon && (
        <span className="
          transition-transform duration-300 ease-flow
          group-hover:translate-x-0.5 group-hover:-translate-y-0.5
          will-change-transform
        ">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      )}
    </Link>
  )
}
