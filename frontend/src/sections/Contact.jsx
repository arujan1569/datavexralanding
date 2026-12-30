import { useEffect, useRef, useState } from 'react';
import { Mail, Clock, MessageSquare, Send, CheckCircle2, Loader2 } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import TurnstileWidget from '../components/TurnstileWidget.jsx';
import { SUPPORT_EMAIL } from '../data/content.js';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';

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

    try {
      const response = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, turnstileToken: captchaToken }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data) {
        setErrors(
          data && Array.isArray(data.errors) && data.errors.length
            ? data.errors
            : [
                {
                  field: '_form',
                  message: data
                    ? data.error ||
                      `Could not send your message. Please try again or email ${SUPPORT_EMAIL}.`
                    : `Could not reach the contact service. Please try again in a moment or email ${SUPPORT_EMAIL}.`,
                },
              ]
        );
        setStatus('idle');
        setCaptchaToken('');
        turnstileRef.current?.reset();
        return;
      }

      setStatus('succeeded');
      setForm(initialForm);
      setCaptchaError('');
      setCaptchaToken('');
      turnstileRef.current?.reset();
    } catch {
      setErrors([
        {
          field: '_form',
          message: `Network error. Please check your connection and try again, or email ${SUPPORT_EMAIL}.`,
        },
      ]);
      setStatus('idle');
      setCaptchaToken('');
      turnstileRef.current?.reset();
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
