import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Eye,
  FileCheck2,
  History,
  Info,
  Layers,
  Layout,
  Lock,
  Monitor,
  Server,
  ShieldCheck,
  Users,
} from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import usePageMeta from '../hooks/usePageMeta.js';

const HERO_VIEWS = [
  {
    id: 'value',
    label: 'Client Value',
    heading: 'Built for operational clarity across teams',
    description:
      'Replace fragmented spreadsheets and ad-hoc notes with one governed record system for sources, pipelines, checks, and incidents.',
    rows: [
      { label: 'Data Sources Registry', status: 'Structured', detail: 'Owners & environments' },
      { label: 'Validation Rules Catalog', status: 'Documented', detail: 'Linked per pipeline' },
      { label: 'Incident Resolution Log', status: 'Accountable', detail: 'Corrective actions' },
    ],
  },
  {
    id: 'stack',
    label: 'Stack Reality',
    heading: 'Transparent, maintainable web architecture',
    description:
      'A clear separation between the implemented PHP/Laravel web application and the product positioning presented to enterprise stakeholders.',
    rows: [
      { label: 'Presentation Layer', status: 'Responsive UI', detail: 'Admin & reporting views' },
      { label: 'Application & Data', status: 'PHP / Laravel', detail: 'SQL-backed records' },
      { label: 'Product Positioning', status: 'Separate Layer', detail: 'Capability showcase' },
    ],
  },
  {
    id: 'governance',
    label: 'Readiness',
    heading: 'Ready for structured governance reviews',
    description:
      'Support internal audits and project handoffs with role-scoped access, configuration histories, and documented issue timelines.',
    rows: [
      { label: 'Role-Based Access', status: 'Scoped', detail: 'By project & environment' },
      { label: 'Configuration History', status: 'Recorded', detail: 'Change traceability' },
      { label: 'Quality & Issue Logs', status: 'Reviewable', detail: 'Audit-friendly records' },
    ],
  },
];

const FOUNDATION_PILLARS = [
  {
    number: '01',
    icon: Eye,
    title: 'Data Observability',
    clientBenefit: 'Eliminate blind spots',
    text: 'Give stakeholders a consistent view of registered data sources, pipeline states, and recorded operational context across projects.',
  },
  {
    number: '02',
    icon: Activity,
    title: 'Pipeline Quality Management',
    clientBenefit: 'Standardize reviews',
    text: 'Organize quality definitions, evaluation results, and follow-up actions directly alongside the pipeline records they govern.',
  },
  {
    number: '03',
    icon: ClipboardCheck,
    title: 'Data Validation',
    clientBenefit: 'Protect business decisions',
    text: 'Document structured validation rules and check outcomes so data teams and business owners share the same quality expectations.',
  },
  {
    number: '04',
    icon: Layers,
    title: 'Processing Visibility',
    clientBenefit: 'Speed up team handoffs',
    text: 'Keep execution histories, run notes, and incident records aligned in one workspace for clear day-to-day operational visibility.',
  },
  {
    number: '05',
    icon: Database,
    title: 'Enterprise Data Infrastructure',
    clientBenefit: 'Position with honesty',
    text: 'Focused on practical governance, maintainable records, and disciplined engineering—without unsupported technology claims.',
  },
];

const ARCHITECTURE_LAYERS = [
  {
    id: 'presentation',
    badge: 'Layer 01 · Implemented UI',
    title: 'Presentation Layer',
    icon: Monitor,
    highlight: 'Responsive web interfaces',
    text: 'Responsive interfaces for data source management, pipeline administration, quality validation, incident tracking, and operational reporting.',
    items: [
      'Data source management screens',
      'Pipeline administration & run records',
      'Quality validation & incident tracking',
      'Operational reporting views',
    ],
  },
  {
    id: 'application',
    badge: 'Layer 02 · Core Backend',
    title: 'Application & Data Layer',
    icon: Server,
    highlight: 'PHP/Laravel & SQL storage',
    text: 'PHP/Laravel application services and SQL-based storage supporting pipeline configurations, quality records, execution histories, and incident information.',
    items: [
      'PHP/Laravel application services',
      'SQL-based relational storage',
      'Pipeline configurations & histories',
      'Quality & incident record persistence',
    ],
  },
  {
    id: 'positioning',
    badge: 'Layer 03 · Showcase',
    title: 'Product Presentation Layer',
    icon: Layout,
    highlight: 'Dedicated positioning layer',
    text: 'A separate landing-page section introducing data engineering capabilities, pipeline quality concepts, and the platform’s technical positioning.',
    items: [
      'Data engineering capability overview',
      'Pipeline quality concept framing',
      'Clear technical positioning',
      'Distinct from runtime application',
    ],
  },
];

const GOVERNANCE_PILLARS = [
  {
    icon: FileCheck2,
    tag: 'Quality Standards',
    title: 'Data Quality Governance',
    text: 'Maintain structured validation rules, quality results, pipeline records, and documented issue histories.',
    checkpoints: [
      'Structured validation rule definitions',
      'Recorded quality check outcomes',
      'Documented issue histories linked to pipelines',
    ],
  },
  {
    icon: Lock,
    tag: 'Permissions',
    title: 'Access & Environment Controls',
    text: 'Apply role-based permissions to data sources, pipeline configurations, and operational records according to project and environment responsibilities.',
    checkpoints: [
      'Role-based access to data sources',
      'Scoped pipeline configuration permissions',
      'Project and environment responsibility boundaries',
    ],
  },
  {
    icon: History,
    tag: 'Auditability',
    title: 'Traceability & Accountability',
    text: 'Maintain pipeline configuration histories, validation records, incident updates, and corrective action histories to support operational reviews and data governance.',
    checkpoints: [
      'Pipeline configuration change histories',
      'Validation and incident update logs',
      'Corrective action records for reviews',
    ],
  },
];

export default function ProductPage() {
  const [activeHeroTab, setActiveHeroTab] = useState('value');
  const activeView = HERO_VIEWS.find((v) => v.id === activeHeroTab) ?? HERO_VIEWS[0];

  usePageMeta({
    title: 'Vex Rely X1 | Enterprise Product Showcase — Datavexra',
    description:
      'Explore Vex Rely X1: technology foundation, transparent PHP/Laravel technical architecture, and enterprise governance readiness for pipeline quality management.',
    path: '/vex-rely-x1',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white">
      {/* =========================================================
          NEW PRODUCT HERO — Sales-Focused Dark Navy Editorial Spread
          ========================================================= */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[460px] w-[460px] rounded-full bg-teal/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 h-[340px] w-[340px] rounded-full bg-teal-dark/25 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-soft transition hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Datavexra home
          </Link>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left: Client Sales Value Proposition */}
            <Reveal className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-soft">
                <ShieldCheck size={14} aria-hidden="true" />
                Vex Rely X1 · Product Showcase
              </p>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                Bring discipline, visibility, and governance to every data pipeline.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Designed for data leaders and engineering teams who need a dependable record system
                for pipeline administration, quality validation, and incident accountability—built
                on a transparent architecture you can evaluate with confidence.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  to="/tech-solution"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-dark"
                >
                  Tech Solution
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  to="/#pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  View plans
                </Link>
              </div>

              <div className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-6">
                <div>
                  <p className="text-lg font-extrabold text-white">3 Layers</p>
                  <p className="mt-0.5 text-xs text-slate-400">Clear technical separation</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-white">RBAC</p>
                  <p className="mt-0.5 text-xs text-slate-400">Role &amp; env controls</p>
                </div>
                <div>
                  <p className="text-lg font-extrabold text-white">Full Trail</p>
                  <p className="mt-0.5 text-xs text-slate-400">Configs, checks &amp; fixes</p>
                </div>
              </div>
            </Reveal>

            {/* Right: Interactive Executive Brief Card */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-6 shadow-2xl backdrop-blur-md">
                <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                  {HERO_VIEWS.map((view) => {
                    const isActive = view.id === activeHeroTab;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => setActiveHeroTab(view.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                          isActive
                            ? 'bg-teal text-white'
                            : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {view.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <h2 className="text-lg font-bold text-white">{activeView.heading}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {activeView.description}
                  </p>
                </div>

                <ul className="mt-6 space-y-3">
                  {activeView.rows.map((row) => (
                    <li
                      key={row.label}
                      className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-navy-800/70 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-white">{row.label}</p>
                        <p className="text-xs text-slate-400">{row.detail}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-teal/20 px-2.5 py-1 text-xs font-bold text-teal-soft">
                        {row.status}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
                  <Users size={14} className="text-teal" aria-hidden="true" />
                  Tailored for data engineering, governance &amp; operations teams
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5.1 — TECHNOLOGY FOUNDATION
          ========================================================= */}
      <section id="technology-foundation" className="border-b border-slate-200 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
                Technology Foundation
              </p>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Focused on data reliability essentials—not buzzwords.
              </h2>
            </Reveal>
            <Reveal delay={0.05} className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                No specific NVIDIA technologies were supplied for Datavexra. Vex Rely X1 focuses its
                technical positioning on data observability, pipeline quality management, data
                validation, processing visibility, and enterprise data infrastructure without making
                unsupported technology claims.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FOUNDATION_PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal
                  key={pillar.title}
                  delay={i * 0.05}
                  className={i === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}
                >
                  <article className="panel flex h-full flex-col justify-between p-6 transition hover:border-teal/50 hover:shadow-md">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-soft text-teal-dark">
                          <Icon size={20} aria-hidden="true" />
                        </span>
                        <span className="text-xs font-extrabold tracking-wider text-slate-400">
                          {pillar.number}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-navy">{pillar.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.text}</p>
                    </div>
                    <p className="mt-5 border-t border-slate-100 pt-3 text-xs font-bold uppercase tracking-wider text-teal-dark">
                      Buyer outcome: {pillar.clientBenefit}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5.2 — TECHNICAL ARCHITECTURE
          ========================================================= */}
      <section id="technical-architecture" className="border-b border-slate-200 bg-cloud py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
              Technical Architecture
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Clear separation between implemented software and product positioning.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Our product presentation clearly distinguishes the implemented web application from
              the broader technical capabilities described in its product positioning.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {ARCHITECTURE_LAYERS.map((layer, i) => {
              const Icon = layer.icon;
              return (
                <Reveal key={layer.id} delay={i * 0.06} className="h-full">
                  <article className="panel flex h-full flex-col p-7 transition hover:border-teal/50 hover:shadow-md">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy text-teal">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700">
                        {layer.badge}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-navy">{layer.title}</h3>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-teal-dark">
                      {layer.highlight}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{layer.text}</p>
                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {layer.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs font-medium text-slate-700"
                        >
                          <CheckCircle2
                            size={14}
                            className="mt-0.5 shrink-0 text-teal"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Transparent scope statement */}
          <Reveal delay={0.12}>
            <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-teal/25 bg-white p-6 shadow-sm sm:flex-row sm:items-start">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal-dark">
                <Info size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-navy">Architecture Scope Statement</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  The product presentation describes the intended platform capabilities without
                  implying that automated data processing, live infrastructure monitoring, or
                  external integrations have been implemented.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          SECTION 5.3 — GOVERNANCE & ENTERPRISE READINESS
          ========================================================= */}
      <section id="governance-readiness" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
              Governance &amp; Enterprise Readiness
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Built for structured reviews, scoped access, and accountability.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Enterprise buyers need predictable control over who can manage pipeline records, how
              quality rules are recorded, and where corrective actions are tracked.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {GOVERNANCE_PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={i * 0.06} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-cloud p-7 transition hover:border-teal/50 hover:bg-white hover:shadow-md">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-soft text-teal-dark">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-dark">
                        {pillar.tag}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-navy">{pillar.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{pillar.text}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4">
                      {pillar.checkpoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs font-medium text-slate-700"
                        >
                          <CheckCircle2
                            size={14}
                            className="mt-0.5 shrink-0 text-teal"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Client-Sales Closing CTA */}
          <Reveal delay={0.1}>
            <div className="mt-16 rounded-2xl border border-teal/25 bg-gradient-to-br from-navy via-navy to-teal-dark p-8 text-white shadow-lg sm:p-12">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-soft">
                    Evaluate Vex Rely X1
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                    Ready to see how Vex Rely X1 fits your data governance workflow?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                    Speak with our team for a guided walkthrough, review our plans, or inspect the
                    separate Tech Solution documentation.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                  <Link
                    to="/#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-navy"
                  >
                    Talk to sales
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link
                    to="/tech-solution"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                  >
                    Tech Solution
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
