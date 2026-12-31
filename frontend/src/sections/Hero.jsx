import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import DashboardPreview from '../components/DashboardPreview.jsx';

const highlights = [
  'Structured pipeline records',
  'Quality results in one place',
  'Incidents tracked to resolution',
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-28 lg:pt-20">
        <Reveal className="lg:col-span-5">
          <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
            Data observability and pipeline quality
          </p>
          <h1 className="mt-5 text-4xl leading-[1.08] text-navy sm:text-5xl lg:text-[3.5rem]">
            Bring Clarity to Pipelines and Data Quality.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-slate-600">
            Track pipeline runs, record quality checks, and manage data incidents in one centralized workspace.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/vex-rely-x1" className="btn-primary">
              Vex Rely X1
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/#features" className="btn-secondary">
              Explore Features
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <Check size={15} className="text-teal" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="lg:col-span-7">
          <DashboardPreview />
        </Reveal>
      </div>
    </section>
  );
}
