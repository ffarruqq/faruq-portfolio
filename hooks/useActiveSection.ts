'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Tracks which case study section is active as the user scrolls.
 * Returns the id of the topmost section currently inside the detection band.
 *
 * ─── Detection band ───────────────────────────────────────────────────────────
 *
 *   ┌──────────────────────────┐  viewport top (0%)
 *   │                          │
 *   │  EXIT_THRESHOLD (5%)     │  A section deactivates when its bottom
 *   │  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─   │  exits above this line — it has "nearly
 *   │                          │  left" the readable view.
 *   │                          │
 *   │  ← active detection →    │  Any section with content inside this band
 *   │      band (~35%)         │  is considered "in view" and eligible to
 *   │                          │  be the active link in the sidebar.
 *   │                          │
 *   │  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─   │  ENTRY_THRESHOLD (60% from bottom = 40%
 *   │  ENTRY_THRESHOLD         │  from top). A new section activates when
 *   │                          │  its top crosses this line — it has filled
 *   │   60% buffer zone        │  ~60% of the visible scroll area.
 *   │                          │
 *   └──────────────────────────┘  viewport bottom (100%)
 *
 * ─── Adjusting the thresholds ─────────────────────────────────────────────────
 *
 *   ENTRY_THRESHOLD  controls when a new section activates (default 60%).
 *                    Raise it (e.g. 70%) to make activation happen sooner.
 *                    Lower it (e.g. 50%) to require more of the section to
 *                    be visible before it activates.
 *
 *   EXIT_THRESHOLD   controls when the previous section deactivates (default 5%).
 *                    Raise it (e.g. 15%) to deactivate sooner while the
 *                    outgoing section still has more content on screen.
 *                    Lower it (e.g. 2%) to keep the old section active until
 *                    it is almost completely off screen.
 */

const ENTRY_THRESHOLD = '60%' // shrunk from the bottom — new section must fill this much
const EXIT_THRESHOLD  = '5%'  // shrunk from the top   — old section deactivates here

export function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '')
  const intersectingIds = useRef<Set<string>>(new Set())

  // Stable string key avoids re-running the effect on every render
  // (array references fail React's equality check even when contents are equal)
  const sectionKey = sectionIds.join(',')

  useEffect(() => {
    const ids = sectionKey.split(',').filter(Boolean)
    if (ids.length === 0) return

    const observers: IntersectionObserver[] = []

    ids.forEach((id) => {
      const element = document.getElementById(id)
      if (!element) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            intersectingIds.current.add(id)
          } else {
            intersectingIds.current.delete(id)
          }

          // Surface the topmost section that is currently inside the band.
          // Iterating in document order (the order of sectionIds) means that
          // when two sections are simultaneously in the band during a slow
          // scroll, the one the user has been reading longest stays active.
          const firstVisible = ids.find((sid) => intersectingIds.current.has(sid))
          if (firstVisible) setActiveId(firstVisible)
        },
        {
          // rootMargin format: top right bottom left
          // Negative values shrink the detection area inward from that edge.
          rootMargin: `-${EXIT_THRESHOLD} 0px -${ENTRY_THRESHOLD} 0px`,
          threshold: 0, // fire as soon as any pixel crosses the band boundary
        }
      )

      observer.observe(element)
      observers.push(observer)
    })

    return () => observers.forEach((obs) => obs.disconnect())
  }, [sectionKey])

  return activeId
}