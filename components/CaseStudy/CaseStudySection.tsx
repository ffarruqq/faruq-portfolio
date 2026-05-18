import { ReactNode } from 'react'

interface CaseStudySectionProps {
  /** Must match the id in the SECTIONS array passed to CaseStudyLayout */
  id: string
  /** Renders as an h2. Omit for sections whose heading lives inside children. */
  title?: string
  children: ReactNode
}

/**
 * Semantic wrapper for each case study section.
 *
 * - id is used by IntersectionObserver (sidebar highlighting) and anchor links.
 * - scroll-mt-20 keeps section anchors 80px below the top edge when
 *   jumping via anchor link. Increase this value if you add a sticky top bar.
 * - Spacing between sections is handled by the parent div.space-y-10 in page.tsx,
 *   so this component carries no vertical margin of its own.
 */
export default function CaseStudySection({
  id,
  title,
  children,
}: CaseStudySectionProps) {
  return (
    <section id={id} className="scroll-mt-20">
      {title && (
        <h2 className="font-inter-16 font-semibold text-[#212121] mb-3">
          {title}
        </h2>
      )}
      <div>{children}</div>
    </section>
  )
}
