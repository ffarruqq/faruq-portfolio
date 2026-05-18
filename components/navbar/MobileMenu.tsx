'use client';

import type { MouseEvent } from 'react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  links: { label: string; href: string }[];
  onClose: () => void;
}

/**
 * MobileMenu — full-screen overlay for mobile navigation.
 *
 * Animation:
 * - On open: panel fades in, links stagger up from below with opacity
 * - On close: panel fades out, then display is set to none
 *
 * Links scale up significantly (text-5xl) for the intended "zoomed in" mobile feel.
 */
export default function MobileMenu({ isOpen, links, onClose }: MobileMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLLIElement[]>([]);
  const pathname = usePathname();

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const isHashLink = href.startsWith('/#');

    if (!isHashLink || pathname !== '/') {
      onClose();
      return;
    }

    const target = document.querySelector(href.slice(1));
    if (!target) {
      onClose();
      return;
    }

    event.preventDefault();
    onClose();
    window.setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', href);
    }, 0);
  };

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    if (isOpen) {
      // Reveal panel
      gsap.set(menu, { display: 'flex' });
      gsap.to(menu, { opacity: 1, duration: 0.3, ease: 'power2.out' });

      // Stagger links in from below
      gsap.fromTo(
        linksRef.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.45,
          ease: 'power2.out',
          delay: 0.1,
        }
      );
    } else {
      // Fade out panel, then hide from DOM flow
      gsap.to(menu, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => gsap.set(menu, { display: 'none' }),
      });
    }
  }, [isOpen]);

  return (
    <div
      ref={menuRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      className="lg:hidden fixed inset-0 z-40 bg-white flex-col px-6 pt-40 pb-12"
      // Start hidden; GSAP controls display and opacity
      style={{ display: 'none', opacity: 0 }}
    >
      <ul role="list" className="flex flex-col gap-10 list-none m-0 p-0">
        {links.map((link, i) => (
          <li
            key={link.href}
            ref={(el) => {
              if (el) linksRef.current[i] = el;
            }}
          >
            <Link
              href={link.href}
              onClick={(event) => handleLinkClick(event, link.href)}
              className="block text-3xl font-bold tracking-tight text-gray-900 hover:text-gray-400 transition-colors duration-200"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

    </div>
  );
}
