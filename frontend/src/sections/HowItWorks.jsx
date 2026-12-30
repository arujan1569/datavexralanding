import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  X,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { steps } from '../data/content.js';

export default function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % steps.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + steps.length) % steps.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex]);

  const activeStep = activeIndex !== null ? steps[activeIndex] : null;

  return (
    <section id="how-it-works" className="border-y border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
            How It Works
          </p>
          <h2 className="mt-4 text-3xl text-navy sm:text-4xl">From Pipeline Records to Actionable Insights.</h2>
          <p className="mt-3 text-base text-slate-600">
            Four clear steps from source setup to resolved issues. Click any step to explore what
            happens behind the scenes.
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.08} className="h-full">
                <button
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-cloud text-left transition hover:border-teal/50 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-teal"
                >
                  <div className="relative w-full overflow-hidden border-b border-slate-200/80 bg-white">
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      width="284"
                      height="177"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-extrabold text-white shadow">
                      {i + 1}
                    </span>
                    <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-navy shadow-sm">
                      {step.duration}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base text-navy">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{step.text}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-semibold text-teal-dark transition group-hover:text-teal">
                      View details
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      {activeStep && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="step-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-5 py-3.5 backdrop-blur">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-xs font-extrabold text-white">
                  {activeIndex + 1}
                </span>
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Step {activeIndex + 1} of {steps.length}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-2.5 py-0.5 text-[11px] font-bold text-teal-dark">
                  <Clock size={12} aria-hidden="true" />
                  {activeStep.duration}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close step details"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-navy"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-hidden border-b border-slate-100 bg-cloud">
              <img
                src={activeStep.image}
                alt={activeStep.imageAlt}
                width="284"
                height="177"
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>

            <div className="p-6">
              <h3 id="step-modal-title" className="text-2xl text-navy">
                {activeStep.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{activeStep.summary}</p>

              <ul className="mt-5 space-y-2.5">
                {activeStep.details.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-soft text-teal-dark">
                      <Check size={12} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-teal/25 bg-teal-soft/40 p-4">
                <Sparkles size={18} className="mt-0.5 shrink-0 text-teal-dark" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-teal-dark">
                    Outcome
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-navy">{activeStep.outcome}</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + steps.length) % steps.length)
                  }
                  className="btn-secondary !px-3.5 !py-2"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % steps.length)}
                  className="btn-primary !px-3.5 !py-2"
                >
                  Next step
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
