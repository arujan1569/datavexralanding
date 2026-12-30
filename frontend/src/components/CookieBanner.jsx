import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Cookie, Settings2, X } from 'lucide-react';

const STORAGE_KEY = 'datavexra_cookie_consent';
const OPEN_EVENT = 'datavexra:open-cookie-preferences';
const CONSENT_EVENT = 'datavexra:cookie-consent-changed';
const TOAST_DURATION_MS = 4000;

const TOAST_MESSAGES = {
  accepted: 'All cookies accepted',
  essential: 'Only essential cookies will be used',
  saved: 'Your cookie preferences have been saved',
};

function parseConsent(raw) {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed?.functionality === 'boolean') return parsed;
  } catch {
    // Ignore malformed storage values
  }
  return null;
}

function readConsent() {
  try {
    const fromStorage = parseConsent(window.localStorage.getItem(STORAGE_KEY));
    if (fromStorage) return fromStorage;
  } catch {
    // Ignore storage access errors
  }

  try {
    const prefix = `${STORAGE_KEY}=`;
    const match = document.cookie.split('; ').find((row) => row.startsWith(prefix));
    if (!match) return null;
    const decoded = decodeURIComponent(match.slice(prefix.length));
    return { essential: true, functionality: decoded === 'all', updatedAt: null };
  } catch {
    // Ignore cookie access errors
    return null;
  }
}

function saveConsent(functionality) {
  const value = {
    essential: true,
    functionality,
    updatedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Ignore storage access errors
  }

  try {
    const encoded = encodeURIComponent(functionality ? 'all' : 'essential');
    document.cookie = `${STORAGE_KEY}=${encoded}; Path=/; Max-Age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie errors
  }

  try {
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
  } catch {
    // Ignore event errors
  }

  return value;
}

export function hasFunctionalityConsent() {
  return Boolean(readConsent()?.functionality);
}

export function openCookiePreferences() {
  window.dispatchEvent(new CustomEvent(OPEN_EVENT));
}

export { CONSENT_EVENT };

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [functionality, setFunctionality] = useState(true);
  const [toast, setToast] = useState(null);
  const panelRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  const closePreferences = useCallback(() => {
    if (!readConsent()) return;
    setShowPreferences(false);
    setVisible(false);
  }, []);

  useEffect(() => {
    const existing = readConsent();
    if (!existing) {
      setVisible(true);
    } else {
      setFunctionality(existing.functionality);
    }

    const handleOpen = () => {
      const current = readConsent();
      setFunctionality(current ? current.functionality : true);
      setShowPreferences(true);
      setVisible(true);
      window.requestAnimationFrame(() => panelRef.current?.focus());
    };

    const handleStorage = (event) => {
      if (event.key !== STORAGE_KEY) return;
      const next = readConsent();
      if (next) setFunctionality(next.functionality);
    };

    window.addEventListener(OPEN_EVENT, handleOpen);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(OPEN_EVENT, handleOpen);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!visible || !showPreferences) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closePreferences();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [visible, showPreferences, closePreferences]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), TOAST_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleAcceptAll = () => {
    saveConsent(true);
    setFunctionality(true);
    setShowPreferences(false);
    setVisible(false);
    showToast(TOAST_MESSAGES.accepted);
  };

  const handleRejectNonEssential = () => {
    saveConsent(false);
    setFunctionality(false);
    setShowPreferences(false);
    setVisible(false);
    showToast(TOAST_MESSAGES.essential);
  };

  const handleSavePreferences = () => {
    saveConsent(functionality);
    setShowPreferences(false);
    setVisible(false);
    showToast(TOAST_MESSAGES.saved);
  };

  const canDismiss = showPreferences && Boolean(readConsent());

  return (
    <>
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-x-0 bottom-5 z-[60] flex justify-center px-4"
        >
          <div className="flex items-center gap-2 rounded-full border border-teal-soft/30 bg-navy px-4 py-2.5 text-sm font-semibold text-white shadow-xl">
            <CheckCircle2 size={16} className="shrink-0 text-teal-soft" aria-hidden="true" />
            {toast.message}
          </div>
        </div>
      )}

      {visible && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-5"
        >
          <div
            ref={panelRef}
            tabIndex={-1}
            aria-labelledby="cookie-banner-title"
            aria-describedby="cookie-banner-description"
            className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 shadow-xl outline-none sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal-dark">
                  <Cookie size={20} aria-hidden="true" />
                </span>
                <div>
                  <h2 id="cookie-banner-title" className="text-base font-bold text-navy sm:text-lg">
                    We use cookies
                  </h2>
                  <p
                    id="cookie-banner-description"
                    className="mt-1.5 text-sm leading-relaxed text-slate-600"
                  >
                    We use essential cookies to keep the site working properly and optional
                    functionality cookies to remember your preferences. Read our{' '}
                    <Link
                      to="/cookies"
                      className="font-semibold text-teal-dark underline underline-offset-2 hover:text-teal"
                    >
                      Cookies Policy
                    </Link>{' '}
                    and{' '}
                    <Link
                      to="/privacy"
                      className="font-semibold text-teal-dark underline underline-offset-2 hover:text-teal"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>

              {canDismiss && (
                <button
                  type="button"
                  onClick={closePreferences}
                  aria-label="Close cookie preferences"
                  className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-navy"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              )}
            </div>

            {showPreferences && (
              <div
                id="cookie-preferences-panel"
                className="mt-5 space-y-3 rounded-xl border border-slate-200 bg-cloud p-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-navy">Necessary / Essential Cookies</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      Required for the website to function and cannot be switched off.
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-teal-soft px-2.5 py-1 text-xs font-bold text-teal-dark">
                    Always on
                  </span>
                </div>

                <div className="border-t border-slate-200 pt-3">
                  <label className="flex cursor-pointer items-start justify-between gap-4">
                    <div>
                      <span className="block text-sm font-bold text-navy">
                        Functionality Cookies
                      </span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">
                        Remember choices such as login details or language preferences.
                      </span>
                    </div>
                    <span className="relative mt-1 inline-flex shrink-0 items-center">
                      <input
                        type="checkbox"
                        checked={functionality}
                        onChange={(e) => setFunctionality(e.target.checked)}
                        className="peer sr-only"
                      />
                      <span className="h-6 w-11 rounded-full bg-slate-300 transition peer-checked:bg-teal peer-focus-visible:ring-2 peer-focus-visible:ring-teal peer-focus-visible:ring-offset-2" />
                      <span className="pointer-events-none absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
                    </span>
                  </label>
                </div>
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setShowPreferences((prev) => !prev)}
                aria-expanded={showPreferences}
                aria-controls="cookie-preferences-panel"
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-navy underline-offset-2 transition hover:text-teal-dark hover:underline sm:justify-start"
              >
                <Settings2 size={15} aria-hidden="true" />
                {showPreferences ? 'Hide preferences' : 'Manage preferences'}
              </button>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleRejectNonEssential}
                  className="btn-secondary px-4 py-2.5 text-xs sm:text-sm"
                >
                  Reject non-essential
                </button>
                {showPreferences ? (
                  <button
                    type="button"
                    onClick={handleSavePreferences}
                    className="btn-primary px-4 py-2.5 text-xs sm:text-sm"
                  >
                    Save preferences
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="btn-primary px-4 py-2.5 text-xs sm:text-sm"
                  >
                    Accept all
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
