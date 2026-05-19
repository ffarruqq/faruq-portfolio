'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Link from 'next/link';
import NavLink from './NavLink';
import HamburgerButton from './HamburgerButton';
import MobileMenu from './MobileMenu';
import { PROJECTS_PATH } from '@/components/Projects/projectsNavigation';

const NAV_LINKS = [
  { label: 'Work', href: PROJECTS_PATH },
  { label: 'About', href: '/about' },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [primaryLink, ...secondaryLinks] = NAV_LINKS;

  useEffect(() => {
    const closeMenu = () => setIsMenuOpen(false);

    window.addEventListener('page-transition-start', closeMenu);
    return () => window.removeEventListener('page-transition-start', closeMenu);
  }, []);

  // Hide on scroll down, reveal on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const nav = navRef.current;
      if (!nav) return;

      if (currentScrollY <= 0) {
        gsap.to(nav, { y: 0, duration: 0.35, ease: 'power2.out' });
      } else if (currentScrollY > lastScrollY.current) {
        // Scrolling down: hide
        gsap.to(nav, { y: '-100%', duration: 0.3, ease: 'power2.in' });
      } else {
        // Scrolling up: reveal
        gsap.to(nav, { y: 0, duration: 0.35, ease: 'power2.out' });
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 bg-white font-sans text-base"
      >
        <nav aria-label="Main navigation">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-[120px] py-6 flex items-center justify-between">

            {/* Site title: always a home link */}
            <Link
              href="/"
              aria-label="Home"
              className="text-base font-medium tracking-tight text-gray-900 hover:text-[#6D5764] transition-colors duration-200"
            >
              Faruq Adeyeye
            </Link>

            {/* Desktop nav: hidden on mobile */}
            <ul className="hidden lg:flex items-center gap-5 list-none m-0 p-0" role="list">
              {primaryLink && (
                <>
                  <li>
                    <NavLink href={primaryLink.href} label={primaryLink.label} />
                  </li>

                  {/* Decorative rectangle placed between first and second links */}
                  <li aria-hidden="true">
                    <span className="block w-2 h-2 bg-[#D8E0E4]" />
                  </li>

                  {secondaryLinks.map((link) => (
                    <li key={link.href}>
                      <NavLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </>
              )}
            </ul>

            {/* Hamburger: visible on mobile only */}
            <HamburgerButton
              isOpen={isMenuOpen}
              onToggle={() => setIsMenuOpen((prev) => !prev)}
            />

          </div>
        </nav>
      </header>

      {/* Mobile overlay menu */}
      <MobileMenu
        isOpen={isMenuOpen}
        links={NAV_LINKS}
        onClose={() => setIsMenuOpen(false)}
      />
    </>
  );
}
