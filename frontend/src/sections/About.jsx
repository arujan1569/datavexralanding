import { Link } from 'react-router-dom';
import { Eye, ClipboardCheck, Siren, ArrowUpRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';

const benefits = [
  {
    title: 'Pipeline Visibility',
    text: 'Every source, config and run in one view.',
    icon: Eye,
  },
  {
    title: 'Data Quality',
    text: 'Validation results tied directly to each run.',
    icon: ClipboardCheck,
  },
  {
    title: 'Incident Response',
    text: 'Clear ownership and timeline to resolution.',
    icon: Siren,
  },
];

const hubTiles = [
  { label: 'Sources', img: '/images/data-source-management-hub.webp', alt: 'Data sources connected to a central database' },
  { label: 'Pipelines', img: '/images/data-pipeline-infrastructure.webp', alt: 'Data pipeline infrastructure illustration' },
  { label: 'Quality', img: '/images/data-quality-monitoring.webp', alt: 'Data quality monitoring dashboard' },
  { label: 'Incidents', img: '/images/incident-response.webp', alt: 'Team coordinating incident response' },
];

export default function About() {
  return (
    <section id="about" className="cv-auto border-y border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="lg:order-2">
          <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
            About
          </p>
          <h2 className="mt-4 text-3xl text-navy sm:text-4xl">Built for Better Data Reliability.</h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600">
            Stop chasing scattered spreadsheets and logs. Datavexra brings your pipeline and quality records together in one visual hub. 
          </p>

          <ul className="mt-8 space-y-5">
            {benefits.map(({ title, text, icon: Icon }) => (
              <li key={title} className="flex items-start gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-soft text-teal-dark">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base text-navy">{title}</h3>
                  <p className="mt-0.5 text-sm text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 rounded-lg border border-teal/30 bg-teal-soft/50 px-4 py-2.5 text-sm font-semibold text-teal-dark transition hover:border-teal hover:bg-teal-soft"
            >
              Read our story
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:order-1">
          <div className="relative rounded-2xl border border-slate-200 bg-cloud p-4 sm:p-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {hubTiles.map((tile) => (
                <div
                  key={tile.label}
                  className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm"
                >
                  <img
                    src={tile.img}
                    alt={tile.alt}
                    width="255"
                    height="159"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="flex items-center gap-2 border-t border-slate-100 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" />
                    <span className="text-xs font-bold text-navy">{tile.label}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-cloud bg-navy px-4 py-2 text-xs font-extrabold text-teal-soft shadow-lg sm:flex">
              One Hub
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
