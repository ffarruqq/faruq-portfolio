'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  PAGE_TRANSITION_COMPLETE_EVENT,
  PROJECTS_PATH,
} from '@/components/Projects/projectsNavigation';

type TransitionStage = 'idle' | 'entering' | 'covered' | 'revealing';

const CURTAIN_ENTER_MS = 980;
const COVERED_DELAY_MS = 180;
const CURTAIN_REVEAL_MS = 220;
const CONTENT_SETTLE_MS = 400;

function isModifiedClick(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

function isRouteChangingLink(anchor: HTMLAnchorElement) {
  if (anchor.target && anchor.target !== '_self') return false;
  if (anchor.hasAttribute('download')) return false;

  const href = anchor.getAttribute('href');
  if (!href || href.startsWith('#')) return false;
  if (/^(mailto:|tel:|sms:)/i.test(href)) return false;

  const url = new URL(anchor.href);
  if (url.origin !== window.location.origin) return false;

  const currentPath = window.location.pathname;
  const currentSearch = window.location.search;
  const isSamePage = url.pathname === currentPath && url.search === currentSearch;
  const isSamePageProjectsLink =
    url.pathname === PROJECTS_PATH &&
    url.search === '' &&
    (currentPath === '/' || currentPath === PROJECTS_PATH);

  return !isSamePage && !isSamePageProjectsLink;
}

function getRouteKey() {
  return `${window.location.pathname}${window.location.search}`;
}

export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [stage, setStage] = useState<TransitionStage>('idle');
  const pendingPathRef = useRef<string | null>(null);
  const isNavigatingRef = useRef(false);
  const currentRouteKeyRef = useRef<string | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  const setTimer = useCallback((callback: () => void, delay: number) => {
    const timer = window.setTimeout(callback, delay);
    timersRef.current.push(timer);
  }, []);

  const revealPage = useCallback(() => {
    document.documentElement.classList.add('page-transition-content-settling');
    setStage('revealing');

    setTimer(() => {
      setStage('idle');
      pendingPathRef.current = null;
      isNavigatingRef.current = false;
      delete document.documentElement.dataset.pageTransition;
      window.dispatchEvent(new CustomEvent(PAGE_TRANSITION_COMPLETE_EVENT));
    }, CURTAIN_REVEAL_MS);

    setTimer(() => {
      document.documentElement.classList.remove('page-transition-content-settling');
    }, CONTENT_SETTLE_MS);
  }, [setTimer]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || isModifiedClick(event)) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest('a[href]');

      if (!(anchor instanceof HTMLAnchorElement) || !isRouteChangingLink(anchor)) {
        return;
      }

      event.preventDefault();
      clearTimers();

      const url = new URL(anchor.href);
      const nextHref = `${url.pathname}${url.search}${url.hash}`;

      window.dispatchEvent(new CustomEvent('page-transition-start'));
      document.documentElement.dataset.pageTransition = 'active';
      pendingPathRef.current = url.pathname;
      isNavigatingRef.current = true;
      setStage('entering');

      setTimer(() => {
        setStage('covered');
        setTimer(() => router.push(nextHref), COVERED_DELAY_MS);
      }, CURTAIN_ENTER_MS);
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      document.documentElement.classList.remove('page-transition-content-settling');
      clearTimers();
    };
  }, [clearTimers, router, setTimer]);

  useEffect(() => {
    currentRouteKeyRef.current = getRouteKey();
  }, [pathname]);

  useEffect(() => {
    if (!isNavigatingRef.current || pendingPathRef.current !== pathname) return;

    clearTimers();
    setStage('covered');

    setTimer(() => {
      revealPage();
    }, COVERED_DELAY_MS);
  }, [clearTimers, pathname, revealPage, setTimer]);

  useEffect(() => {
    const handlePopState = () => {
      const nextRouteKey = getRouteKey();

      if (currentRouteKeyRef.current === nextRouteKey) {
        return;
      }

      currentRouteKeyRef.current = nextRouteKey;
      clearTimers();
      window.dispatchEvent(new CustomEvent('page-transition-start'));
      document.documentElement.dataset.pageTransition = 'active';
      setStage('entering');

      setTimer(() => {
        setStage('covered');
        setTimer(() => {
          revealPage();
        }, COVERED_DELAY_MS);
      }, CURTAIN_ENTER_MS);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [clearTimers, revealPage, setTimer]);

  return (
    <div
      aria-hidden="true"
      className={`page-transition-curtain page-transition-curtain--${stage}`}
    />
  );
}
