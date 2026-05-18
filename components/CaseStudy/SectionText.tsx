import { ReactNode } from 'react'

interface SectionTextProps {
  children: ReactNode
  /** Optional extra Tailwind classes — e.g. 'mt-6' for spacing above */
  className?: string
}

/**
 * Typography wrapper for body text in case study sections.
 *
 * Applies:
 *   - Inter Tight 16px (via .font-inter-16 from typography.css)
 *   - 170% line-height  (overrides the 150% default in typography.css)
 *   - 12px paragraph spacing between consecutive <p> tags
 *   - 12px list item spacing
 *   - Disc / decimal list markers with consistent indent
 *
 * Usage:
 *   <SectionText>
 *     <p>First paragraph.</p>
 *     <p>Second paragraph — automatically spaced 12px below the first.</p>
 *     <ul>
 *       <li>Item one</li>
 *       <li>Item two</li>
 *     </ul>
 *   </SectionText>
 */
export default function SectionText({ children, className = '' }: SectionTextProps) {
  return (
    <div
      className={[
        // Base typography
        'font-inter-16 text-[#555555] leading-[1.7]',

        // Paragraph spacing (12px between consecutive <p> elements)
        '[&>p+p]:mt-3',

        // Lists — spacing above the list block and between items
        '[&>ul]:mt-3 [&>ul>li+li]:mt-3',
        '[&>ol]:mt-3 [&>ol>li+li]:mt-3',

        // List markers and indent
        '[&>ul]:list-disc [&>ul]:pl-5',
        '[&>ol]:list-decimal [&>ol]:pl-5',

        // Bold inside body text
        '[&_strong]:font-semibold [&_strong]:text-[#333333]',

        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}
