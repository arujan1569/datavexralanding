import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

const companyStats = [
  { label: 'Founded', value: '2023', icon: Calendar },
  { label: 'Core Focus', value: 'Data Reliability', icon: Target },
  { label: 'Built For', value: 'Modern Data Teams', icon: Users },
  { label: 'Unified Modules', value: '6 Connected', icon: ShieldCheck },
];

export default function AboutPage() {
  usePageMeta({
    title: 'About Datavexra | Data Pipeline & Quality Management',
    description:
      'Learn how Datavexra brings pipeline records, data quality results and incident tracking into one structured workspace for modern data teams.',
    path: '/about',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-cloud">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark transition hover:text-teal"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to home
          </Link>

          <Reveal className="mt-8 max-w-3xl">
            <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
              About Us
            </p>
            <h1 className="mt-4 text-4xl leading-tight text-navy sm:text-5xl">
              Bringing Structure and Clarity to Modern Data Teams.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Datavexra was created so data engineers never have to spend the first hour of a
              failed run searching across disconnected tools, spreadsheets and logs.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {companyStats.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-200 bg-cloud p-5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-soft text-teal-dark">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <p className="mt-4 text-xs font-semibold text-slate-500">{label}</p>
                <p className="mt-0.5 text-lg font-extrabold text-navy">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/images/data-source-management.webp"
                alt="Data team collaborating around a shared data platform"
                width="387"
                height="242"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
              />
              <img
                src="/images/pipeline-configuration.webp"
                alt="Modern data pipeline infrastructure"
                width="387"
                height="242"
                loading="lazy"
                decoding="async"
                className="mt-6 aspect-[4/3] w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
              Our Story
            </p>
            <h2 className="mt-4 text-3xl text-navy sm:text-4xl">
              Built From Real Pipeline Challenges.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              In 2023, our founding team saw the same problem repeat across growing data squads:
              pipeline metadata lived in one place, run logs lived in another, quality checks were
              scattered in scripts, and incident notes vanished in chat history.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We built Datavexra to unify those records inside a single, dependable hub—so teams
              can review the same facts, resolve issues faster and spend more time building great
              data products.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
