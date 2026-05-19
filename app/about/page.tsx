"use client";

import { useState, useRef, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface AboutSectionProps {
  label: string;
  children: React.ReactNode;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

/** Reusable section block: greyed label + body content */
function AboutSection({ label, children }: AboutSectionProps) {
  return (
    <section className="flex flex-col gap-2">
      {/* Label: Inter Tight 14px, semibold, #9A9A9A */}
      <p className="font-inter-14 font-semibold uppercase tracking-widest text-[#9A9A9A]">
        {label}
      </p>
      {/* Body content */}
      <div>{children}</div>
    </section>
  );
}

/** "obvious reasons" span with dotted underline + emoji tooltip */
function ObviousReasons() {
  const [visible, setVisible] = useState(false);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Desktop: hover
  const handleMouseEnter = () => setVisible(true);
  const handleMouseLeave = () => setVisible(false);

  // Mobile: long-press (500ms)
  const handleTouchStart = useCallback(() => {
    longPressTimer.current = setTimeout(() => setVisible(true), 500);
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    // Hide after a short delay so user can see it
    setTimeout(() => setVisible(false), 1200);
  }, []);

  return (
    <span className="relative inline-block">
      {/* Emoji tooltip */}
      <span
        aria-hidden="true"
        className={[
          "pointer-events-none absolute left-1/2 -translate-x-1/2 -top-6",
          "text-xl select-none",
          "transition-all duration-200 ease-out",
          visible
            ? "opacity-100 -translate-y-0"
            : "opacity-0 translate-y-1",
        ].join(" ")}
      >
        💰💰
      </span>

      {/* The phrase */}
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

// ─── Body paragraph helper ─────────────────────────────────────────────────────

/** Consistent body <p>: Inter Tight 20px, regular, leading-[1.7], #212121 */
function BodyP({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-inter-20 font-normal text-[#212121]">
      {children}
    </p>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <main className="w-full px-4 sm:px-8 lg:px-[120px]">
      {/* Max-width container, centered */}
      <div className="w-full max-w-[712px] mx-auto flex flex-col gap-16 py-16">

        {/* ── Section 1: WHO AM I ──────────────────────────────────────────── */}
        <AboutSection label="Who am I">
          <div className="flex flex-col gap-4">
            <BodyP>
              I&apos;m Faruq Adeyeye, a designer raised in Nigeria, and I&apos;m
              currently trying my best to find my place in the growing world of
              design and tech. I grew up watching cartoons and drawing stuff,
              went on to study computer engineering at Obafemi Awolowo
              University, and now I spend my time building usable digital
              experiences for different kinds of people.
            </BodyP>
            <BodyP>
              My design practice currently involves product and web design,
              research and graphic design. I love learning new things and
              recently, I&apos;ve been typing a lot while using AI to code.
            </BodyP>
          </div>
        </AboutSection>

        {/* ── Section 2: Two-column grid ───────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[40px]">
          <AboutSection label="What I'm up to">
            <BodyP>
              Trying to get better at different kinds of design - graphics and
              branding especially
            </BodyP>
          </AboutSection>

          <AboutSection label="Why design">
            <BodyP>
              Apart from <ObviousReasons />, I wanted to be part of the cool
              people who build stuff for other people
            </BodyP>
          </AboutSection>
        </div>

        {/* ── Section 3: WHAT I LOVE ───────────────────────────────────────── */}
        <AboutSection label="What I love">
          <div className="flex flex-col gap-4">
            <BodyP>
              Outside of design, it&apos;s a whole bunch of stuff. I&apos;m usually 
              reading or watching historical content. Apart from that, playing football and football games, 
              watching football (lifelong Chelsea fan), watching anime and movies, 
              reading books and manga, and listening to music on Spotify and YouTube.
            </BodyP>
            <BodyP>
              I&apos;m currently reading about the patrician houses, and the
              great military and political figures of the ancient Roman empire.
            </BodyP>
          </div>
        </AboutSection>

      </div>
    </main>
  );
}
