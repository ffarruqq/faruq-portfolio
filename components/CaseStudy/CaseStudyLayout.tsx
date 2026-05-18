'use client'

import { ReactNode } from 'react'
import { useActiveSection } from '@/hooks/useActiveSection'
import CaseStudySidebar from './CaseStudySidebar'

// ─── TYPES ────────────────────────────────────────────────────────────────────

export interface SectionLink {
  id: string
  label: string
}

interface CaseStudyLayoutProps {
  sections: SectionLink[]
  children: ReactNode
}

// ─── COMPONENT ────────────────────────────────────────────────────────────────

/**
 * Root layout for all case study pages.
 *
 * Structure:
 *   956px grid left-aligned inside the shared navbar/footer shell (lg+)
 *   ├── 244px sidebar column  (hidden on < lg, replaced by mobile pill)
 *   └── flex-1 content column (naturally 712px at lg+)
 *
 * To reuse for a new case study:
 *   1. Define a SECTIONS array in the page file (id + label per section).
 *   2. Wrap your content with <CaseStudyLayout sections={SECTIONS}>.
 *   3. Add <CaseStudySection id="..."> wrappers whose ids match the SECTIONS array.
 *
 * Nothing in this file needs to change between case studies.
 */
export default function CaseStudyLayout({ sections, children }: CaseStudyLayoutProps) {
  const sectionIds = sections.map((s) => s.id)
  const activeId = useActiveSection(sectionIds)

  return (
    <>
      {/* Mobile floating pill — fixed, outside layout flow */}
      <div className="lg:hidden">
        <CaseStudySidebar sections={sections} activeId={activeId} isMobile />
      </div>

      {/* Page layout */}
      <div className="w-full mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[120px] pb-25">
        <div className="max-w-[956px] lg:flex lg:flex-row pt-6">

          {/* Desktop sidebar column */}
          <div className="hidden lg:block w-[244px] shrink-0">
            <CaseStudySidebar sections={sections} activeId={activeId} />
          </div>

          {/* Content column — flex-1 resolves to 712px at lg+ inside the 956px container */}
          <div className="flex-1 min-w-0">
            {children}
          </div>

        </div>
      </div>
    </>
  )
}
