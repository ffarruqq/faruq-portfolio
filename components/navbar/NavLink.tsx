'use client';

import type { MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavLinkProps {
  href: string;
  label: string;
}

/**
 * NavLink — desktop navigation link with dual-layer vertical slide on hover.
 *
 * How it works:
 * - Two identical text spans are stacked inside an overflow:hidden container.
 * - Layer 1 sits at translateY(0), slides to translateY(-100%) on hover.
 * - Layer 2 sits at translateY(100%) (below, clipped), slides to translateY(0) on hover.
 * - Both move simultaneously, creating the "flow through" effect.
 */
export default function NavLink({ href, label }: NavLinkProps) {
  const pathname = usePathname();
  const isHashLink = href.startsWith('/#');
  const isActive = isHashLink ? pathname === '/' : pathname === href;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isHashLink || pathname !== '/') return;

    const target = document.querySelector(href.slice(1));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.pushState(null, '', href);
  };

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      onClick={handleClick}
      className="group relative block overflow-hidden text-base font-medium leading-none text-gray-900"
    >
      {/* Layer 1 — visible by default, exits upward on hover */}
      <span
        className="block transition-transform duration-300 ease-in-out group-hover:-translate-y-full"
      >
        {label}
      </span>

      {/* Layer 2 — hidden below, enters from below on hover */}
      <span
        className="absolute top-0 left-0 block translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0 text-[#6D5764]"
        aria-hidden="true"
      >
        {label}
      </span>
    </Link>
  );
}
