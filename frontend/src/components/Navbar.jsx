import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { navLinks } from '../data/content.js';

const HIDDEN_IN_HEADER = new Set(['#how-it-works', '#demo', '#reviews']);
const headerLinks = navLinks.filter((link) => !HIDDEN_IN_HEADER.has(link.href));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState(headerLinks[0]?.href ?? '#home');

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 8);

      const offset = y + 140;
      let current = headerLinks[0]?.href ?? '#home';

      for (const link of headerLinks) {
        if (!link.href.startsWith('#')) continue;
        const el = document.querySelector(link.href);
        if (el && el.offsetTop <= offset) {
          current = link.href;
        }
      }

      // Highlight the last section when scrolled to the bottom of the page
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 24) {
        const last = headerLinks[headerLinks.length - 1];
        if (last) current = last.href;
      }

      setActiveHref(current);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleLinkClick = (href) => {
    setActiveHref(href);
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur'
          : 'border-b border-transparent bg-cloud/95 backdrop-blur'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Logo />

        <ul className="hidden items-center gap-6 lg:flex">
          {headerLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 text-sm font-semibold transition ${
                    isActive ? 'text-teal-dark' : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-teal"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link to="/vex-rely-x1" className="btn-primary !px-4 !py-2.5">
            Vex Rely X1
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy md:hidden"
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white md:hidden">
          <ul className="mx-auto max-w-7xl space-y-1 px-4 py-4">
            {headerLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block rounded-lg px-3 py-3 text-base font-semibold transition ${
                      isActive
                        ? 'bg-teal-soft text-teal-dark'
                        : 'text-navy hover:bg-slate-100'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="pt-3">
              <Link
                to="/vex-rely-x1"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Vex Rely X1
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
