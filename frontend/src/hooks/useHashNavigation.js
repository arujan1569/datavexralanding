import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Below-the-fold sections use `content-visibility: auto`, so skipped sections
 * report a placeholder height instead of their real height. Anchor jumps need
 * every section laid out for real before the target position is measured, so
 * the first hash navigation switches all sections to `content-visibility:
 * visible` for the rest of the visit (there is no cost on a plain page load).
 */
function enableRealLayout() {
  document.documentElement.classList.add('cv-anchor');
  // Force layout so section positions reflect their real, rendered heights.
  void document.documentElement.offsetHeight;
}

function scrollToHash(hash) {
  if (!hash || hash === '#') return false;
  const target = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!target) return false;

  enableRealLayout();
  target.scrollIntoView({ block: 'start' });
  return true;
}

/**
 * Keeps in-page anchor navigation accurate:
 * - intercepts plain clicks on same-page `#hash` links (navbar, footer, CTAs)
 * - handles hash changes from the browser (back/forward, direct links)
 * - handles router navigations that target `/#hash` (e.g. from /checkout/cancel)
 */
export default function useHashNavigation() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (pathname !== '/' || !hash) return undefined;
    // Wait one frame so freshly mounted landing sections are in the DOM.
    const frame = window.requestAnimationFrame(() => scrollToHash(hash));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.pathname === '/') scrollToHash(window.location.hash);
    };

    const handleClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('#') || href === '#') return;
      if (window.location.pathname !== '/') return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;

      event.preventDefault();
      if (window.location.hash !== href) window.history.pushState(null, '', href);
      scrollToHash(href);
      // Skip link: move keyboard focus to the main landmark as well.
      if (target.id === 'main') target.focus({ preventScroll: true });
    };

    window.addEventListener('hashchange', handleHashChange);
    document.addEventListener('click', handleClick);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      document.removeEventListener('click', handleClick);
    };
  }, []);
}
