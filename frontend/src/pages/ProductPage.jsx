import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  Database,
  GitBranch,
  History,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { featureList, steps } from '../data/content.js';

const icons = { Database, GitBranch, History, ShieldCheck, AlertTriangle, BarChart3 };

const highlights = [
  'One workspace for pipeline records',
  'Quality checks tied to every run',
  'Incidents tracked to resolution',
];

export default function ProductPage() {
  usePageMeta({
    title: 'Vex Rely X1 | Datavexra',
    description:
      'Discover Vex Rely X1 from Datavexra, the structured workspace for pipeline records, data quality results and incident management.',
    path: '/vex-rely-x1',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-cloud">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark transition hover:text-teal"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to home
          </Link>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
                <Sparkles size={14} aria-hidden="true" />
                Vex Rely X1
              </p>
              <h1 className="mt-5 text-4xl leading-[1.08] text-navy sm:text-5xl">
                The structured workspace for reliable data pipelines.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
                Vex Rely X1 brings pipeline records, data quality results and incident management
                together in one clear, dependable hub—so your team always knows what is running,
                what passed, and what needs attention.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/#pricing" className="btn-primary">
                  View pricing
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/#contact" className="btn-secondary">
                  Talk to our team
                </Link>
              </div>

              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-slate-700"
                  >
                    <Check size={15} className="text-teal" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <figure className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.28)] sm:p-3">
                <img
                  src="/images/hero.webp"
                  alt="Datavexra dashboard showing pipeline, quality and reporting insights"
                  width="500"
                  height="500"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <figcaption className="sr-only">
                  Vex Rely X1 workspace preview for pipeline records, quality checks and incidents.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
              What&apos;s inside
            </p>
            <h2 className="mt-4 text-3xl text-navy sm:text-4xl">
              Everything your data team needs in one place.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Six connected modules cover the full pipeline lifecycle, from source registration to
              resolution of production incidents.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featureList.map((feature, i) => {
              const Icon = icons[feature.icon];
              return (
                <Reveal key={feature.key} delay={(i % 3) * 0.06} className="h-full">
                  <article className="panel flex h-full flex-col overflow-hidden transition hover:border-teal/50 hover:shadow-md">
                    <div className="overflow-hidden border-b border-slate-100 bg-cloud">
                      <img
                        src={feature.image}
                        alt={feature.imageAlt}
                        width="387"
                        height="242"
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-teal">
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <h3 className="text-base text-navy">{feature.title}</h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{feature.text}</p>
                      <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                        {feature.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                          >
                            <Check
                              size={14}
                              className="mt-0.5 shrink-0 text-teal"
                              aria-hidden="true"
                            />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="border-y border-slate-200 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
              How it works
            </p>
            <h2 className="mt-4 text-3xl text-navy sm:text-4xl">
              From pipeline records to actionable insights.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Set up your workspace in four clear steps and keep every run, check and incident
              connected.
            </p>
          </Reveal>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-cloud">
                    <div className="relative overflow-hidden border-b border-slate-200/80 bg-white">
                      <img
                        src={step.image}
                        alt={step.imageAlt}
                        width="284"
                        height="177"
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-extrabold text-white shadow">
                        {i + 1}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-base text-navy">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.text}</p>
                      <p className="mt-auto pt-4 text-xs font-semibold text-teal-dark">
                        {step.duration}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-teal/20 bg-gradient-to-br from-white to-teal-soft p-8 text-center shadow-sm sm:p-12">
            <h2 className="text-2xl text-navy sm:text-3xl">
              Ready to bring clarity to your data pipelines?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
              Start with the plan that fits your team, or reach out to see how Vex Rely X1 can
              support your pipeline operations.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/#pricing" className="btn-primary">
                Pricing plan
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/#contact" className="btn-secondary">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
