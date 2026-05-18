"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface SectionSeparatorProps {
  /** Text label rendered in all-caps next to the line */
  label: string;
  /** Controls whether the text sits on the left or right of the line */
  textPosition: "left" | "right";
}

export default function SectionSeparator({
  label,
  textPosition,
}: SectionSeparatorProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  // Variant 1 (text right): line draws left → right, anchor at left edge
  // Variant 2 (text left):  line draws right → left, anchor at right edge
  const transformOrigin =
    textPosition === "right" ? "left center" : "right center";

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Line draws in from its anchored edge
      tl.to(lineRef.current, {
        scaleX: 1,
        duration: 1,
        ease: "power2.out",
      })
        // Text fades in with a slight lead-lag (0.1s after line starts)
        .to(
          textRef.current,
          {
            opacity: 1,
            duration: 0.6,
            ease: "power1.out",
          },
          0.1
        );
    });

    return () => ctx.revert();
  }, [transformOrigin]);

  const lineStyles: React.CSSProperties = {
    transform: "scaleX(0)",
    transformOrigin,
  };

  const textStyles: React.CSSProperties = {
    opacity: 0,
    fontFamily: "var(--font-inter-tight)",
  };

  return (
    // Outer wrapper handles responsive horizontal margins
    <div className="w-full px-4 sm:px-8 lg:px-[120px]">
      <div
        role="separator"
        aria-label={`Section: ${label}`}
        // gap-6 = 24px, constant at all breakpoints per design spec
        // flex-nowrap ensures layout never breaks to column
        className="max-w-[1200px] mx-auto h-8 flex items-center gap-6 flex-nowrap"
      >
        {/* Variant 2: text on the left */}
        {textPosition === "left" && (
          <span
            ref={textRef}
            style={textStyles}
            // text-[16px] → sm:text-[20px] → lg:text-[28px] matches
            // font-inter-14/16/20/28 scale from typography.css
            className="text-[14px] sm:text-[16px] lg:text-[20px] leading-[1.5]
                       font-medium uppercase tracking-wide
                       whitespace-nowrap shrink-0 text-neutral-900"
          >
            {label}
          </span>
        )}

        {/* Line — flex-1 fills all remaining horizontal space */}
        <div
          ref={lineRef}
          aria-hidden="true"
          style={lineStyles}
          className="flex-1 h-[2px] bg-[#D8E0E4] shrink-0"
        />

        {/* Variant 1: text on the right */}
        {textPosition === "right" && (
          <span
            ref={textRef}
            style={textStyles}
            className="text-[14px] sm:text-[16px] lg:text-[20px] leading-[1.5]
                       font-medium uppercase tracking-wide
                       whitespace-nowrap shrink-0 text-neutral-900"
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
