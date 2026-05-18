// components/ui/HoverWord.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Interactive inline word with an emoji tooltip that appears above on hover.
//
// Behaviour:
//   Desktop  → emoji shows on mouseenter / hides on mouseleave
//   Mobile   → emoji toggles on tap (onClick)
//   Keyboard → emoji shows on focus / hides on blur (tabIndex="0")
//
// The dotted underline signals interactivity without disrupting the type flow.
// The emoji fades in and slides up 4px — a micro-motion that feels alive
// without drawing too much attention away from the copy.
// ─────────────────────────────────────────────────────────────────────────────

'use client'

import { useState } from 'react'

interface HoverWordProps {
  children: string
  emoji: string
}

export default function HoverWord({ children, emoji }: HoverWordProps) {
  const [isActive, setIsActive] = useState(false)

  return (
    <span
      // Position context for the absolutely placed emoji
      className="relative inline-block cursor-default select-none"
      tabIndex={0}
      // Desktop: hover
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
      // Keyboard: focus
      onFocus={() => setIsActive(true)}
      onBlur={() => setIsActive(false)}
      // Touch: tap toggles
      onClick={() => setIsActive(prev => !prev)}
    >

      {/* ── Emoji tooltip ──────────────────────────────────────────────────────
          Absolutely positioned above the word, centred horizontally.
          - -translate-x-1/2 + left-1/2 → horizontal centre
          - bottom-full + mb-1          → sits 4px above the word's baseline
          - translate-y-1 → translate-y-0 → subtle upward slide on activation
          - opacity-0 → opacity-100     → fade in
      ──────────────────────────────────────────────────────────────────────── */}
      <span
        aria-hidden="true"
        className={`
          absolute left-1/2 -translate-x-1/2 bottom-full mb-1
          text-[20px] leading-none
          pointer-events-none select-none
          transition-all duration-200 ease-out
          ${isActive
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-1'
          }
        `}
      >
        {emoji}
      </span>

      {/* ── Word with dotted underline ─────────────────────────────────────────
          border-dotted + border-b signals interactivity.
          border-current inherits the text colour so it works on any background.
          pb-px gives a 1px gap between the text descenders and the underline.
      ──────────────────────────────────────────────────────────────────────── */}
      <span className="text-[#9a9090] border-b border-dotted border-current pb-px">
        {children}
      </span>

    </span>
  )
}