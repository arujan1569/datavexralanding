import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm, ValidationError } from '@formspree/react';
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import Logo from './Logo.jsx';
import { openCookiePreferences } from './CookieBanner.jsx';
import { navLinks, CONTACT_EMAIL } from '../data/content.js';

const NEWSLETTER_FORM_ID = 'xbgywpyj';

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/Datavexra/',
    path: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  },
  {
    label: 'Pinterest',
    href: 'https://www.pinterest.com/Datavexra/',
    path: 'M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@Datavexra',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
];

const companyLinks = [
  { label: 'About Datavexra', href: '#about' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Vex Rely X1', to: '/vex-rely-x1' },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [state, handleSubmit, resetForm] = useForm(NEWSLETTER_FORM_ID);

  useEffect(() => {
    if (state.succeeded) setEmail('');
  }, [state.succeeded]);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (state.succeeded || state.errors) resetForm();
  };

  const hasEmailError = Boolean(state.errors?.getFieldErrors('email')?.length);

  return (
    <footer className="bg-navy text-slate-300">
      <div className="border-b border-white/10 bg-teal-dark">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10 lg:px-8">
          <div>
            <p className="text-base font-extrabold text-white">
              Ready to bring clarity to your data pipelines?
            </p>
            <p className="text-xs text-teal-soft sm:text-sm">
              Centralize sources, quality checks and incidents in one structured hub.
            </p>
          </div>

          <div className="w-full lg:w-[420px]">
            <form
              onSubmit={handleSubmit}
              aria-label="Newsletter subscription"
              className="flex flex-col gap-2 sm:flex-row"
            >
              <input type="hidden" name="_subject" value="Newsletter subscription" />
              <input type="hidden" name="formType" value="newsletter" />
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                name="email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                placeholder="Enter your email"
                value={email}
                onChange={handleEmailChange}
                aria-invalid={hasEmailError || undefined}
                aria-describedby={hasEmailError ? 'footer-newsletter-email-error' : undefined}
                className="min-w-0 flex-1 rounded-lg border border-white bg-white px-4 py-2.5 text-sm font-medium text-navy shadow-sm placeholder:text-slate-400 focus:border-teal-soft focus:outline-none focus:ring-2 focus:ring-white/70 aria-[invalid=true]:border-red-300"
              />
              <button
                type="submit"
                disabled={state.submitting}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-navy px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {state.submitting ? 'Subscribing…' : 'Subscribe'}
                {state.submitting ? (
                  <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowUpRight size={15} aria-hidden="true" />
                )}
              </button>
            </form>

            <div role="status" aria-live="polite" className="mt-2 min-h-[1.25rem]">
              {state.succeeded && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-white">
                  <CheckCircle2 size={14} className="shrink-0" aria-hidden="true" />
                  You&apos;re subscribed! We&apos;ll send Datavexra updates to your inbox.
                </p>
              )}
              <ValidationError
                id="footer-newsletter-email-error"
                field="email"
                errors={state.errors}
                className="mt-1 text-xs font-medium text-red-100"
                role="alert"
              />
              <ValidationError
                errors={state.errors}
                className="mt-1 text-xs font-medium text-red-100"
                role="alert"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
            Datavexra is a structured platform for pipeline records, data quality results and
            operational incidents.
          </p>

          <ul className="mt-6 flex items-center gap-2.5" aria-label="Social media">
            {socialLinks.map(({ label, href, path }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Datavexra on ${label}`}
                  title={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-teal hover:bg-teal hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="17"
                    height="17"
                    fill="currentColor"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d={path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Product">
          <h2 className="text-sm font-bold text-white">Product</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.slice(1).map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-sm font-bold text-white">Company</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {companyLinks.map((link) => (
              <li key={link.label}>
                {link.to ? (
                  <Link to={link.to} className="transition hover:text-white">
                    {link.label}
                  </Link>
                ) : (
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-white">Support</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="transition hover:text-white">
                {CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <Link to="/privacy" className="transition hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="transition hover:text-white">
                Terms and Conditions
              </Link>
            </li>
            <li>
              <Link to="/cookies" className="transition hover:text-white">
                Cookies Policy
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={openCookiePreferences}
                className="transition hover:text-white"
              >
                Cookie Preferences
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs text-slate-400 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Datavexra. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
