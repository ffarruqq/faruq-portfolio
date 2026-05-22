'use client';

import { useCallback, useRef, useState } from 'react';

export default function ObviousReasons() {
  const [visible, setVisible] = useState(false);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => setVisible(true);
  const handleMouseLeave = () => setVisible(false);

  const handleTouchStart = useCallback(() => {
    longPressTimer.current = setTimeout(() => setVisible(true), 500);
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    setTimeout(() => setVisible(false), 1200);
  }, []);

  return (
    <span className="relative inline-block">
      <span
        aria-hidden="true"
        className={[
          'pointer-events-none absolute left-1/2 -translate-x-1/2 -top-6',
          'text-xl select-none',
          'transition-all duration-200 ease-out',
          visible ? 'opacity-100 -translate-y-0' : 'opacity-0 translate-y-1',
        ].join(' ')}
      >
        {'\u{1F4B0}\u{1F4B0}'}
      </span>

      <span
        className="text-[#9A9A9A] border-b border-dotted border-[#9A9A9A] cursor-default"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        obvious reasons
      </span>
    </span>
  );
}

