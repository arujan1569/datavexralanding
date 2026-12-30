import { useState } from 'react';
import {
  Database,
  GitBranch,
  History,
  ShieldCheck,
  AlertTriangle,
  BarChart3,
  ArrowUpRight,
  ChevronUp,
  Check,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { featureList } from '../data/content.js';

const icons = { Database, GitBranch, History, ShieldCheck, AlertTriangle, BarChart3 };

export default function Features() {
  const [expanded, setExpanded] = useState({});

  const toggle = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="features" className="cv-auto py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
            Features
          </p>
          <h2 className="mt-4 text-3xl text-navy sm:text-4xl">Your Data Quality Work, All in One Place.</h2>
          <p className="mt-3 text-base text-slate-600">
            Six visual modules to organize sources, track runs, check quality, and resolve incidents. 
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featureList.map((f, i) => {
            const Icon = icons[f.icon];
            const isOpen = Boolean(expanded[f.key]);
            return (
              <Reveal key={f.key} delay={(i % 3) * 0.06} className="h-full">
                <article
                  className={`panel group flex h-full flex-col overflow-hidden transition ${
                    isOpen ? 'border-teal/60 shadow-md' : 'hover:border-teal/50 hover:shadow-md'
                  }`}
                >
                  <div className="overflow-hidden border-b border-slate-100 bg-cloud">
                    <img
                      src={f.image}
                      alt={f.imageAlt}
                      width="387"
                      height="242"
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-teal">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <h3 className="text-base text-navy">{f.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.text}</p>

                    {isOpen && (
                      <div
                        id={`feature-details-${f.key}`}
                        className="mt-4 rounded-xl border border-teal/20 bg-cloud p-4"
                      >
                        <ul className="space-y-2">
                          {f.details.map((item) => (
                            <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                              <Check size={14} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <a
                          href="#contact"
                          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-teal-dark transition hover:text-teal"
                        >
                          Enquire about {f.title.toLowerCase()}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      </div>
                    )}

                    <div className="mt-auto pt-5">
                      <button
                        type="button"
                        onClick={() => toggle(f.key)}
                        aria-expanded={isOpen}
                        aria-controls={`feature-details-${f.key}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-teal-dark transition hover:text-teal"
                      >
                        {isOpen ? 'Show less' : f.cta}
                        {isOpen ? (
                          <ChevronUp size={15} aria-hidden="true" />
                        ) : (
                          <ArrowUpRight
                            size={15}
                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
