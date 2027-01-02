import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { navLinks } from '../data/content.js';

const LANDING_SECTION_IDS = new Set(navLinks.map((link) => link.href.slice(1)));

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
  const navigate = useNavigate();

  useEffect(() => {
    if (pathname !== '/' || !hash) return undefined;
    // Wait one frame so freshly mounted landing sections are in the DOM.
    const frame = window.requestAnimationFrame(() => scrollToHash(hash));
    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  // Section anchors such as `#about` only exist on the landing page. When one
  // is used from another route (e.g. clicking "About" on /vex-rely-x1),
  // forward it to the matching landing section instead of leaving a dead hash.
  useEffect(() => {
    if (pathname === '/' || !hash) return;
    const id = decodeURIComponent(hash.slice(1));
    if (!LANDING_SECTION_IDS.has(id)) return;
    if (document.getElementById(id)) return;
    navigate(`/${hash}`, { replace: true });
  }, [pathname, hash, navigate]);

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
      if (window.location.pathname !== '/') {
        const id = decodeURIComponent(href.slice(1));
        if (!LANDING_SECTION_IDS.has(id)) return;
        event.preventDefault();
        navigate(`/#${id}`);
        return;
      }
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
  }, [navigate]);
}
