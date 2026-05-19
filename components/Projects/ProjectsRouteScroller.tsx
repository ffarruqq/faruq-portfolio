'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  PAGE_TRANSITION_COMPLETE_EVENT,
  PROJECTS_PATH,
  scrollToProjects,
} from './projectsNavigation';

export default function ProjectsRouteScroller() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== PROJECTS_PATH) return;

    let timeoutId: number | undefined;
    let frameId: number | undefined;

    const scroll = () => {
      frameId = window.requestAnimationFrame(() => {
        scrollToProjects();
      });
    };

    if (document.documentElement.dataset.pageTransition === 'active') {
      window.addEventListener(PAGE_TRANSITION_COMPLETE_EVENT, scroll, {
        once: true,
      });
    } else {
      timeoutId = window.setTimeout(scroll, 80);
    }

    return () => {
      window.removeEventListener(PAGE_TRANSITION_COMPLETE_EVENT, scroll);
      if (timeoutId) window.clearTimeout(timeoutId);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [pathname]);

  return null;
}
