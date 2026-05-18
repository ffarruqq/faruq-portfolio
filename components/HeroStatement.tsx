'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * HeroStatement
 *
 * Primary identity block for the portfolio homepage.
 * - Typography:  font-inter-44 class (Inter Tight, 150% line-height)
 *                font-size overridden responsively via CSS variable
 *                arbitrary properties so Tailwind breakpoints apply
 * - Weight:      font-medium (500)
 * - Colour:      #212121
 * - Max width:   712px — enforces the Figma line-break behaviour
 *                at all viewport widths including large screens
 * - Padding:     Inlined directly on the section element.
 *                px-4 → sm:px-6 → md:px-12 → lg:pl-[120px]
 * - Animation:   GSAP fade + slide-up on mount
 */
export default function HeroStatement() {
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = headingRef.current
    if (!el) return

    gsap.fromTo(
      el,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power2.out',
        delay: 0.15,
      }
    )
  }, [])

  return (
    <section
      aria-label="Introduction"
      className="
        pt-15
        pb-20
        lg:pt-24
        lg:pb-30
        px-4
        sm:px-8
        lg:px-[120px]
      "
    >
      {/* Content column — centered within the section's symmetric padding.
          mx-auto ensures this aligns with other sections that use the same
          1200px container. The h1's max-w-[712px] still enforces the
          Figma line-break regardless of how wide the viewport gets. */}
      <div className="w-full max-w-[1200px] mx-auto">
        <h1
          ref={headingRef}
          className={[
            // Base typography class — sets font-family and line-height (150%)
            // via your CSS variables; font-size is overridden below per breakpoint
            'font-inter-44',

            // Responsive font-size using your CSS variables directly.
            // lg:  44px — matches Figma desktop spec exactly
            // base: 28px — comfortable at mobile/tablet
            '![font-size:var(--ft-inter-28)]',
            'lg:![font-size:var(--ft-inter-44)]',

            // Weight and colour
            'font-medium',
            'text-[#212121]',

            // Width constraint — enforces 712px cap and left-aligns text.
            // max-w keeps lines breaking at the Figma width on large screens.
            'w-full',
            'max-w-[712px]',

            // Text alignment — explicit even though left is the default
            'text-left',
          ].join(' ')}
        >
          I&rsquo;m Faruq, a Product/UI/UX person passionate about building
          usable experiences for the people who need them.
        </h1>
      </div>
    </section>
  )
}