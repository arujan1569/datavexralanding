import { useEffect, useRef, useState } from 'react';
import { Mail, Clock, MessageSquare, Send, CheckCircle2, Loader2 } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import TurnstileWidget from '../components/TurnstileWidget.jsx';
import { SUPPORT_EMAIL } from '../data/content.js';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';
const FORMSPREE_CONTACT_ENDPOINT =
  import.meta.env.VITE_CONTACT_FORM_ENDPOINT || 'https://formspree.io/f/xvkrlwkr';

const contactFieldNames = ['name', 'email', 'company', 'message'];

async function readJsonResponse(response) {
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  if (!contentType.includes('json')) return null;
  return response.json().catch(() => null);
}

function normalizeApiErrors(data, fallbackMessage) {
  if (data && Array.isArray(data.errors) && data.errors.length) return data.errors;
  return [{ field: '_form', message: (data && data.error) || fallbackMessage }];
}

function normalizeFormspreeErrors(data) {
  if (data && Array.isArray(data.errors) && data.errors.length) {
    const normalized = data.errors
      .filter((item) => item && (item.field || item.message))
      .map((item) => ({
        field: contactFieldNames.includes(item.field) ? item.field : '_form',
        message: item.message || 'Please check this field and try again.',
      }));
    if (normalized.length) return normalized;
  }
  return null;
}

const contactItems = [
  {
    label: 'Email',
    value: SUPPORT_EMAIL,
    href: `mailto:${SUPPORT_EMAIL}`,
    icon: Mail,
  },
  {
    label: 'Response time',
    value: 'Within 1 business day',
    icon: Clock,
  },
  {
    label: 'Support',
    value: 'Onboarding, demos & enterprise plans',
    icon: MessageSquare,
  },
];

const initialForm = { name: '', email: '', company: '', message: '' };
const knownFields = ['name', 'email', 'company', 'message', '_captcha'];

const fieldClass =
  'mt-1.5 w-full rounded-lg border border-slate-300 bg-cloud px-3.5 py-2.5 text-sm text-navy placeholder:text-slate-400 focus:border-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal/30 aria-[invalid=true]:border-red-400';

const errorClass = 'mt-1.5 text-xs font-medium text-red-600';

function FieldErrors({ id, errors }) {
  if (!errors.length) return null;
  return (
    <p id={id} role="alert" className={errorClass}>
      {errors.map((error) => error.message).join(' ')}
    </p>
  );
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState([]);
  const [captchaToken, setCaptchaToken] = useState('');
  const [captchaError, setCaptchaError] = useState('');
  const [captchaLoaded, setCaptchaLoaded] = useState(false);
  const turnstileRef = useRef(null);
  const captchaSlotRef = useRef(null);

  // Defer the third-party Turnstile script until the contact form is close to
  // the viewport (or the visitor tries to submit) so it never competes with
  // the initial page load.
  useEffect(() => {
    const node = captchaSlotRef.current;
    if (!node || captchaLoaded) return undefined;

    if (!('IntersectionObserver' in window)) {
      setCaptchaLoaded(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCaptchaLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [captchaLoaded]);

  const errorsFor = (field) => errors.filter((error) => error.field === field);
  const hasFieldError = (field) => errors.some((error) => error.field === field);
  const fieldErrorProps = (field) =>
    hasFieldError(field)
      ? { 'aria-invalid': true, 'aria-describedby': `contact-${field}-error` }
      : {};

  const formErrors = errors.filter((error) => !knownFields.includes(error.field));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === 'succeeded') setStatus('idle');
    if (errors.length) {
      setErrors((prev) =>
        prev.filter((error) => error.field && error.field !== '_captcha' && error.field !== name)
      );
    }
  };

  const handleToken = (token) => {
    setCaptchaToken(token);
    if (token) {
      setCaptchaError('');
      setErrors((prev) =>
        prev.length ? prev.filter((error) => error.field !== '_captcha') : prev
      );
    }
  };

  const submitViaApi = async (payload) => {
    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, turnstileToken: captchaToken }),
      });

      const data = await readJsonResponse(response);

      // Plain HTML responses come from static hosting rewrites or an unavailable
      // proxy; 404/405 mean no API route is deployed; server errors mean the API
      // cannot deliver the message right now. In all cases fall back to posting
      // straight to Formspree below.
      if (!data || response.status >= 500 || response.status === 404 || response.status === 405) {
        return { handled: false };
      }
      if (response.ok) return { handled: true, ok: true };

      return {
        handled: true,
        ok: false,
        errors: normalizeApiErrors(
          data,
          `Could not send your message. Please try again or email ${SUPPORT_EMAIL}.`
        ),
      };
    } catch {
      return { handled: false };
    }
  };

  const submitViaFormspree = async (payload) => {
    const response = await fetch(FORMSPREE_CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        company: payload.company,
        message: payload.message,
        _replyto: payload.email,
        _subject: 'New Datavexra website enquiry',
      }),
    });

    const data = await readJsonResponse(response);

    if (response.ok && data && data.ok !== false) return { ok: true };

    const errors = normalizeFormspreeErrors(data);
    if (errors) return { ok: false, errors };

    return {
      ok: false,
      errors: [
        {
          field: '_form',
          message:
            (data && typeof data.error === 'string' && data.error) ||
            `Could not send your message. Please try again or email ${SUPPORT_EMAIL}.`,
        },
      ],
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    if (!captchaToken) {
      setCaptchaLoaded(true);
      setErrors((prev) => {
        const withoutCaptcha = prev.filter((error) => error.field !== '_captcha');
        return [
          ...withoutCaptcha,
          { field: '_captcha', message: 'Please complete the human verification.' },
        ];
      });
      return;
    }

    setStatus('submitting');
    setErrors([]);

    const payload = {
      name: form.name,
      email: form.email,
      company: form.company,
      message: form.message,
    };

    const finishSuccess = () => {
      setStatus('succeeded');
      setForm(initialForm);
      setCaptchaError('');
      setCaptchaToken('');
      turnstileRef.current?.reset();
    };

    const finishFailure = (nextErrors) => {
      setErrors(nextErrors);
      setStatus('idle');
      setCaptchaToken('');
      turnstileRef.current?.reset();
    };

    const apiResult = await submitViaApi(payload);

    if (apiResult.ok) {
      finishSuccess();
      return;
    }

    if (apiResult.handled) {
      finishFailure(apiResult.errors);
      return;
    }

    // Static deployments (Apache/Netlify/Vercel without the Node API) and local
    // previews have no /api/contact route. Deliver via Formspree directly so the
    // form still works there; the Turnstile check above still gates submission.
    try {
      const directResult = await submitViaFormspree(payload);
      if (directResult.ok) {
        finishSuccess();
        return;
      }
      finishFailure(directResult.errors);
    } catch {
      finishFailure([
        {
          field: '_form',
          message: `Network error. Please check your connection and try again, or email ${SUPPORT_EMAIL}.`,
        },
      ]);
    }
  };

  return (
    <section id="contact" className="cv-auto py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
            Contact
          </p>
          <h2 className="mt-4 text-3xl text-navy sm:text-4xl">Get in Touch.</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
            Have questions about pipelines, plans or enterprise setup? Send us a message and our
            team will follow up.
          </p>

          <ul className="mt-8 space-y-4">
            {contactItems.map(({ label, value, href, icon: Icon }) => (
              <li
                key={label}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal-dark">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-500">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm font-bold text-navy hover:text-teal-dark">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-bold text-navy">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-semibold text-navy">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Alex Rivera"
                  className={fieldClass}
                  {...fieldErrorProps('name')}
                />
                <FieldErrors id="contact-name-error" errors={errorsFor('name')} />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-semibold text-navy">
                  Work email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  value={form.email}
                  onChange={handleChange}
                  placeholder="alex@company.com"
                  className={fieldClass}
                  {...fieldErrorProps('email')}
                />
                <FieldErrors id="contact-email-error" errors={errorsFor('email')} />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-company" className="block text-sm font-semibold text-navy">
                Company / Team
              </label>
              <input
                id="contact-company"
                name="company"
                type="text"
                maxLength={200}
                value={form.company}
                onChange={handleChange}
                placeholder="Optional"
                className={fieldClass}
                {...fieldErrorProps('company')}
              />
              <FieldErrors id="contact-company-error" errors={errorsFor('company')} />
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="block text-sm font-semibold text-navy">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                maxLength={5000}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us about your pipelines or questions..."
                className={`${fieldClass} resize-y`}
                {...fieldErrorProps('message')}
              />
              <FieldErrors id="contact-message-error" errors={errorsFor('message')} />
            </div>

            <div className="mt-5">
              <div ref={captchaSlotRef} className="min-h-[65px] w-full">
                {captchaLoaded && (
                  <TurnstileWidget
                    ref={turnstileRef}
                    siteKey={TURNSTILE_SITE_KEY}
                    onToken={handleToken}
                    onError={setCaptchaError}
                  />
                )}
              </div>
              {captchaError ? (
                <p id="contact-captcha-widget-error" role="alert" className={errorClass}>
                  {captchaError}
                </p>
              ) : null}
              <FieldErrors id="contact-captcha-error" errors={errorsFor('_captcha')} />
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending…' : 'Send Message'}
                {status === 'submitting' ? (
                  <Loader2 size={15} className="animate-spin" aria-hidden="true" />
                ) : (
                  <Send size={15} aria-hidden="true" />
                )}
              </button>
              <p className="text-xs text-slate-500">
                Or email{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-teal-dark hover:underline">
                  {SUPPORT_EMAIL}
                </a>
              </p>
            </div>

            {formErrors.length > 0 && (
              <p
                role="alert"
                className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700"
              >
                {formErrors.map((error) => error.message).join(' ')}
              </p>
            )}

            <div role="status" aria-live="polite" className="mt-4">
              {status === 'succeeded' && (
                <p className="flex items-center gap-2 rounded-lg bg-teal-soft px-3.5 py-2.5 text-sm font-medium text-teal-dark">
                  <CheckCircle2 size={16} className="shrink-0" aria-hidden="true" />
                  Thanks! Your message has been sent. We&apos;ll get back to you within 1 business
                  day.
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
