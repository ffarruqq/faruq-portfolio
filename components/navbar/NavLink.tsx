'use client';

import type { MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  isProjectsPath,
  PROJECTS_PATH,
  scrollToProjects,
} from '@/components/Projects/projectsNavigation';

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
  const isProjectsLink = href === PROJECTS_PATH;
  const isActive = isProjectsLink ? isProjectsPath(pathname) : pathname === href;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isProjectsLink || !isProjectsPath(pathname)) return;

    const didScroll = scrollToProjects(true);
    if (!didScroll) return;

    event.preventDefault();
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
        aria-hidden="true"
        data-label={label}
        className="absolute top-0 left-0 block translate-y-full transition-transform duration-300 ease-in-out group-hover:translate-y-0 text-[#6D5764] before:block before:content-[attr(data-label)]"
      />
    </Link>
  );
}
