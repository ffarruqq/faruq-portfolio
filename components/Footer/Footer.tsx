// components/Footer.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Portfolio footer — Swiss grid layout
// Structure: Top row (3-col grid) + Bottom row (centered tagline)
// ─────────────────────────────────────────────────────────────────────────────

import FlowLink from '@/components/Footer/FlowLink'
import HoverWord from '@/components/Footer/HoverWord'

export default function Footer() {
  return (
    <footer aria-label="Site footer" className="w-full">
 
      {/* ── Outer wrapper ──────────────────────────────────────────────────────
          Matches the horizontal margin system used by every other component
          on the page. Three breakpoint steps:
            px-4          → 16px gutters on mobile
            sm:px-8       → 32px gutters on small tablets
            lg:px-[120px] → 120px gutters on desktop (1440px - 240px = 1200px content)
          This means the footer content width and left/right edges always
          line up with the rest of the page — no custom max-width logic needed.
      ──────────────────────────────────────────────────────────────────────── */}
      <div className="w-full mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[120px]">
 
        {/* ── Inner container — border + vertical padding ────────────────────
            border-t is here (not on footer) so the stroke respects the same
            horizontal margins as the content, scaling with the wrapper above.
            pt-10     → 40px top padding between stroke and first content row
            pb-[60px] → 60px bottom padding (Tailwind's default scale skips
                         pb-15, so we use the explicit pixel value instead)
        ──────────────────────────────────────────────────────────────────── */}
        <div className="border-t border-[#D8E0E4] pt-10 pb-[60px]">
 
          {/* ── TOP ROW ───────────────────────────────────────────────────────
              Desktop : 3-col grid — identity | links | cta
              Mobile  : flex-col stack in source order, left-aligned
          ──────────────────────────────────────────────────────────────────── */}
          <div className="
            flex flex-col gap-8
            md:grid md:grid-cols-3 md:gap-0 md:items-start
            mb-10
          ">
 
            {/* ── Section 1: Identity ── */}
            <address className="not-italic flex flex-col gap-1 md:justify-self-start">
              <p className="
                font-[family-name:var(--font-inter-tight)]
                text-base leading-[1.5] font-medium text-[#1a1a1a]
              ">
                Faruq Adeyeye
              </p>
              <p className="
                font-[family-name:var(--font-inter-tight)]
                text-base leading-[1.5] font-normal text-[#6D5764]
              ">
                Lagos, NG
                <span
                  aria-hidden="true"
                  className="inline-block w-1.5 h-1.5 bg-[#C5B9B4] rounded-sm mx-2 align-middle"
                />
                2026
              </p>
            </address>
 
            {/* ── Section 2: Social Links ───────────────────────────────────
                Desktop : horizontal row, 40px gap between links
                Mobile  : vertical stack, 40px gap between links
                Rectangles removed entirely — spacing alone separates links.
            ──────────────────────────────────────────────────────────────── */}
            <nav aria-label="External profiles" className="md:justify-self-center">
              <ul role="list" className="flex flex-col gap-10 md:flex-row md:items-center md:gap-10">
                <li>
                  <FlowLink href="https://drive.google.com/file/d/1GAm2LLFf5anGnHT9pipfNu_0awb1AlDn/view?usp=drive_link" external>
                  Resume
                  </FlowLink>
                </li>
                <li>
                  <FlowLink href="https://linkedin.com/in/faruq-adeyeye" external>
                    LinkedIn
                  </FlowLink>
                </li>
                <li>
                  <FlowLink href="https://dribbble.com/faruq_adeyeye" external>
                    Dribbble
                  </FlowLink>
                </li>
              </ul>
            </nav>
 
            {/* ── Section 3: Contact CTA ── */}
            <div className="md:justify-self-end">
              <FlowLink href="mailto:faruqadeyeye.ao@gmail.com" withIcon>
                Let&apos;s work together
              </FlowLink>
            </div>
 
          </div>
 
          {/* ── BOTTOM ROW ────────────────────────────────────────────────────
              Tagline — left-aligned on mobile, centred on desktop to sit
              below the SocialLinks column (the natural middle of the grid)
          ──────────────────────────────────────────────────────────────────── */}
          <div className="flex justify-start md:justify-center">
            <p className="
              font-[family-name:var(--font-geist-mono)]
              text-base leading-[2.0] tracking-[-0.01em]
              font-normal text-[#1a1a1a]
            ">
              Made with{' '}
              <HoverWord emoji="👀">eyes</HoverWord>
              {', '}
              <HoverWord emoji="🤲🏽">hands</HoverWord>
              {' and '}
              <HoverWord emoji="🤖">AI</HoverWord>
            </p>
          </div>
 
        </div>
      </div>
    </footer>
  )
}