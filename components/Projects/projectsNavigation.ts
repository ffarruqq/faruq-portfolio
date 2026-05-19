export const PROJECTS_PATH = '/projects';
export const PROJECTS_SECTION_ID = 'projects';
export const PAGE_TRANSITION_COMPLETE_EVENT = 'page-transition-complete';

export function isProjectsPath(pathname: string | null) {
  return pathname === '/' || pathname === PROJECTS_PATH;
}

export function scrollToProjects(updateUrl = false) {
  const target = document.getElementById(PROJECTS_SECTION_ID);
  if (!target) return false;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });

  if (updateUrl && window.location.pathname !== PROJECTS_PATH) {
    window.history.pushState(null, '', PROJECTS_PATH);
  }

  return true;
}
