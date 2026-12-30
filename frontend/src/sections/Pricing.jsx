import { useState } from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { plans } from '../data/content.js';

export default function Pricing() {
  const [billing, setBilling] = useState('monthly');

  return (
    <section id="pricing" className="cv-auto py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
            Pricing
          </p>
          <h2 className="mt-4 text-3xl text-navy sm:text-4xl">Flexible Plans for Every Data Team.</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Start with a plan that matches your pipeline count, then move up as your team grows.
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col items-center gap-3">
          <div role="group" aria-label="Billing period" className="inline-flex rounded-lg border border-slate-200 bg-white p-1">
            {['monthly', 'yearly'].map((period) => (
              <button
                key={period}
                type="button"
                aria-pressed={billing === period}
                onClick={() => setBilling(period)}
                className={`rounded-md px-4 py-2 text-sm font-semibold capitalize transition ${
                  billing === period ? 'bg-navy text-white' : 'text-slate-600 hover:text-navy'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
          <p className="text-xs text-slate-500">Yearly billing saves 20 percent.</p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {plans.map((plan, i) => (
            <Reveal key={plan.key} delay={i * 0.08} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-2xl bg-white p-7 ${
                  plan.recommended
                    ? 'border-2 border-teal shadow-[0_20px_50px_-24px_rgba(13,148,136,0.45)] lg:-my-4'
                    : 'border border-slate-200 shadow-sm'
                }`}
              >
                {plan.recommended && (
                  <span className="absolute -top-3 left-7 rounded-full bg-teal-dark px-3 py-1 text-xs font-bold text-white">
                    Recommended
                  </span>
                )}

                <h3 className="text-xl text-navy">{plan.name}</h3>
                <p className="mt-2 min-h-[2.5rem] text-sm leading-relaxed text-slate-600">{plan.description}</p>

                <p className="mt-6 flex items-baseline gap-1.5">
                  {plan.custom ? (
                    <span className="text-3xl font-extrabold text-navy">Custom pricing</span>
                  ) : (
                    <>
                      <span className="text-4xl font-extrabold tabular-nums text-navy">
                        ${billing === 'monthly' ? plan.monthly : plan.yearly}
                      </span>
                      <span className="text-sm text-slate-500">/ month</span>
                    </>
                  )}
                </p>
                <p className="mt-1 h-5 text-xs text-slate-500">
                  {!plan.custom && billing === 'yearly' ? 'Billed yearly' : ''}
                </p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-slate-100 pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm text-slate-700">
                      <Check size={16} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  {plan.custom ? (
                    <a href="#contact" className="btn-secondary w-full">
                      Contact sales
                    </a>
                  ) : (
                    <a
                      href={plan.paymentLinks?.[billing]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full ${plan.recommended ? 'btn-primary' : 'btn-secondary'}`}
                    >
                      Choose {plan.name}
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-8 flex max-w-2xl items-center justify-center gap-1.5 text-center text-xs text-slate-500">
          <ShieldCheck size={14} className="text-teal" aria-hidden="true" />
          Secure checkout powered by Stripe. Opens in a new tab. Prices and plan limits are demonstration values.
        </p>
      </div>
    </section>
  );
}
