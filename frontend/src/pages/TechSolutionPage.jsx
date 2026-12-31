import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta.js';

/**
 * Telemetry pipeline records and SDK deep-dive editorial data
 */
const PIPELINE_RECORDS = [
  {
    id: 'pl-01',
    name: 'orders_etl_prod',
    sourceType: 'ETL / ELT',
    status: 'Healthy',
    schemaDrift: '0 changes',
    nullRateVariance: '+0.02%',
    freshnessLag: '1.2s',
    tensorRtLatencyMs: 3.4,
    eventsPerSec: '412K/s',
  },
  {
    id: 'pl-02',
    name: 'clickstream_kafka_bus',
    sourceType: 'Streaming',
    status: 'Drift Detected',
    schemaDrift: '2 cols altered',
    nullRateVariance: '+4.85%',
    freshnessLag: '0.4s',
    tensorRtLatencyMs: 2.8,
    eventsPerSec: '1.8M/s',
  },
  {
    id: 'pl-03',
    name: 'lakehouse_finance_rollup',
    sourceType: 'Lakehouse',
    status: 'Healthy',
    schemaDrift: '0 changes',
    nullRateVariance: '0.00%',
    freshnessLag: '4.1s',
    tensorRtLatencyMs: 4.9,
    eventsPerSec: '295K/s',
  },
  {
    id: 'pl-04',
    name: 'user_events_warehouse',
    sourceType: 'Warehouse',
    status: 'Warning',
    schemaDrift: '1 type shift',
    nullRateVariance: '+1.14%',
    freshnessLag: '8.7s',
    tensorRtLatencyMs: 3.9,
    eventsPerSec: '640K/s',
  },
];

const SDK_DEEP_DIVES = [
  {
    id: 'rapids',
    badge: 'STAGE 01 · DATAFRAME ACCELERATION',
    title: 'NVIDIA RAPIDS',
    subtitle: 'cuDF & cuML GPU-Native Profiling',
    bottleneck:
      'Computing column-level statistics, null-rate distributions, cardinality shifts, and historical baselines across billions of pipeline rows on CPU-bound dataframes introduces severe memory thrashing and delays anomaly detection during peak batch windows.',
    implementation:
      'We deploy cuDF and cuML to accelerate end-to-end ETL telemetry profiling pipelines. Incoming metadata, partition logs, and schema snapshots are parsed, aggregated, and clustered directly in GPU VRAM, delivering substantial throughput gains compared to standard multi-node CPU clusters.',
    metrics: [
      { label: 'Profiling Target', value: 'GPU VRAM' },
      { label: 'Core Libraries', value: 'cuDF / cuML' },
    ],
    icon: <Cpu className="w-5 h-5 text-[#0D928A]" />,
  },
  {
    id: 'morpheus',
    badge: 'STAGE 02 · STREAMING AI PIPELINES',
    title: 'NVIDIA Morpheus',
    subtitle: 'Real-Time Behavioral Profiling & Fingerprinting',
    bottleneck:
      'Achieving 100% visibility across high-velocity streaming telemetry, SQL query logs, and access metadata to detect subtle pipeline anomalies and schema regressions in real time overwhelms conventional CPU rule engines.',
    implementation:
      'Datavexra leverages the NVIDIA Morpheus framework to construct streaming AI pipelines that perform continuous behavioral profiling and anomaly scoring. Morpheus accelerates the inspection of unstructured query logs and pipeline events, flagging anomalous volume drops, unexpected freshness lags, and cascading upstream failures in real time.',
    metrics: [
      { label: 'Stream Visibility', value: '100%' },
      { label: 'Detection Mode', value: 'Continuous' },
    ],
    icon: <Activity className="w-5 h-5 text-[#0D928A]" />,
  },
  {
    id: 'tensorrt',
    badge: 'STAGE 03 · COMPILED INFERENCE',
    title: 'NVIDIA TensorRT',
    subtitle: 'Deterministic FP16 / INT8 Execution Engines',
    bottleneck:
      'Running deep time-series transformers and autoencoder models simultaneously across thousands of monitored data tables introduces inference latency that violates enterprise SLA alerting thresholds.',
    implementation:
      'Our PyTorch-trained anomaly detection and forecasting models are exported via ONNX and compiled using NVIDIA TensorRT. By applying FP16 and INT8 quantization, layer fusion, and kernel autotuning, TensorRT produces low-latency, deterministic execution engines capable of scoring thousands of concurrent pipeline metrics under heavy enterprise load.',
    metrics: [
      { label: 'Precision', value: 'FP16 / INT8' },
      { label: 'Model Export', value: 'ONNX' },
    ],
    icon: <Zap className="w-5 h-5 text-[#0D928A]" />,
  },
];

export default function TechSolutionPage() {
  usePageMeta({
    title: 'Tech Solution Doc | Datavexra',
    description:
      'Datavexra enterprise data observability and pipeline quality architecture, accelerated by NVIDIA RAPIDS, Morpheus and TensorRT.',
    path: '/vex-rely-x1',
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [selectedPipelineId, setSelectedPipelineId] = useState('pl-02');
  const selectedPipeline =
    PIPELINE_RECORDS.find((p) => p.id === selectedPipelineId) ?? PIPELINE_RECORDS[0];
  const handleSmoothScroll = (e, targetId) => {
    if (targetId.startsWith('#') && targetId.length > 1) {
      const el = document.querySelector(targetId);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-black antialiased selection:bg-[#CBFBF1] selection:text-black">
      {/* Main Editorial Container */}
      <main className="mx-auto w-full max-w-[1380px] space-y-20 px-5 py-10 sm:space-y-28 sm:px-8 sm:py-16 lg:space-y-32 lg:px-12 lg:py-20">
        {/* =========================================================
        1. HERO SECTION — Editorial Magazine Cover Spread
        ========================================================= */}
        <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Masthead & Lead */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
            <div className="space-y-6">
              {/* Eyebrow Label */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0D928A]/25 bg-[#CBFBF1]/70 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-black sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#0D928A]" />
                DATA ENGINEERING / DATA INFRASTRUCTURE · PRODUCTION ARCHITECTURE
              </div>
              {/* Cover Display Typography */}
              <div className="space-y-4">
                <h1 className="text-5xl font-black leading-[0.92] tracking-[-0.04em] text-black sm:text-7xl lg:text-[88px]">
                  Datavexra<span className="text-[#0D928A]">.</span>
                </h1>
                <p className="max-w-2xl text-xl font-semibold leading-[1.25] tracking-[-0.02em] text-black sm:text-2xl lg:text-[26px]">
                  Enterprise Data Observability &amp; Pipeline Quality, Accelerated by NVIDIA
                </p>
              </div>
              {/* Editorial Lead */}
              <p className="max-w-2xl text-base leading-[1.65] text-black/75 sm:text-lg">
                Continuously monitor, validate, and diagnose distributed ETL/ELT workflows, data
                warehouses, lakehouses, and streaming event buses in real time. Datavexra executes
                automated schema drift detection, volume profiling, and root-cause lineage analysis
                across billions of telemetry events with sub-second alerting latency.
              </p>
            </div>
            {/* Two Required Hero Buttons */}
            <div className="flex flex-col items-stretch gap-3.5 pt-2 sm:flex-row sm:items-center">
              <a
                href="https://app.datavexra.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0D928A] px-7 py-4 text-sm font-semibold tracking-tight text-white shadow-[0_12px_30px_-10px_rgba(13,146,138,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0a7a73] sm:text-base"
              >
                Explore the Dashboard
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#nvidia-sdk"
                onClick={(e) => handleSmoothScroll(e, '#nvidia-sdk')}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-black bg-white px-7 py-4 text-sm font-semibold tracking-tight text-black transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#CBFBF1]/45 sm:text-base"
              >
                Nvidia SDK
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
            {/* Magazine Metadata Strip */}
            <div className="grid max-w-xl grid-cols-3 gap-4 border-t border-black/10 pt-6 sm:gap-8">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black/50">
                  Domain
                </p>
                <p className="mt-0.5 text-sm font-semibold text-black">datavexra.com</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black/50">
                  Program
                </p>
                <p className="mt-0.5 text-sm font-semibold text-black">NVIDIA Inception</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-black/50">
                  Cloud Target
                </p>
                <p className="mt-0.5 text-sm font-semibold text-black">AWS EC2 P4 / P5</p>
              </div>
            </div>
          </div>
          {/* Right Sleek Modern Dashboard Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white/85 p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.18)] backdrop-blur-md sm:p-7">
              {/* Subtle #CBFBF1 radial wash */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#CBFBF1] opacity-80 blur-3xl" />
              <div className="relative space-y-6">
                {/* Preview Top Bar */}
                <div className="flex items-center justify-between border-b border-black/[0.08] pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D928A] text-xs font-bold text-white">
                      DV
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-tight text-black">
                        Live Telemetry Plane
                      </p>
                      <p className="text-[11px] text-black/55">GPU-Native · TensorRT Engine</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CBFBF1] px-2.5 py-1 text-[11px] font-bold text-[#0D928A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0D928A]" />
                    OPTIMAL
                  </span>
                </div>
                {/* Live KPI Mini-Grid */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="rounded-2xl border border-[#0D928A]/20 bg-[#CBFBF1]/35 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-black/60">
                      Alerting Latency
                    </p>
                    <p className="mt-1 text-2xl font-black tracking-tight text-black sm:text-3xl">
                      0.38<span className="ml-0.5 text-sm font-bold text-[#0D928A]">s</span>
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#0D928A]">
                      Sub-second SLA met
                    </p>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-white p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-black/60">
                      Events Ingested
                    </p>
                    <p className="mt-1 text-2xl font-black tracking-tight text-black sm:text-3xl">
                      4.2<span className="ml-0.5 text-sm font-bold text-black/60">B+</span>
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-black/60">
                      24h rolling window
                    </p>
                  </div>
                </div>
                {/* Anomaly Score Trend SVG Chart */}
                <div className="space-y-3 rounded-2xl border border-black/10 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-bold text-black">Real-Time Anomaly Score</p>
                    <span className="rounded-md bg-[#CBFBF1]/60 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0D928A]">
                      FP16 · 3.4ms
                    </span>
                  </div>
                  <div className="h-32 w-full">
                    <svg
                      viewBox="0 0 360 120"
                      className="h-full w-full overflow-visible"
                      aria-label="Anomaly score trend chart"
                    >
                      <defs>
                        <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0D928A" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#CBFBF1" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>
                      {/* Subtle gridlines */}
                      <line x1="0" y1="25" x2="360" y2="25" stroke="#000" strokeOpacity="0.06" />
                      <line x1="0" y1="60" x2="360" y2="60" stroke="#000" strokeOpacity="0.06" />
                      <line x1="0" y1="95" x2="360" y2="95" stroke="#000" strokeOpacity="0.06" />
                      {/* Area */}
                      <path
                        d="M0,92 L40,86 L80,88 L120,70 L160,76 L200,42 L240,58 L280,28 L320,44 L360,34 L360,115 L0,115 Z"
                        fill="url(#heroAreaGrad)"
                      />
                      {/* Stroke */}
                      <path
                        d="M0,92 L40,86 L80,88 L120,70 L160,76 L200,42 L240,58 L280,28 L320,44 L360,34"
                        fill="none"
                        stroke="#0D928A"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Highlighted drift spike dot */}
                      <circle cx="280" cy="28" r="5" fill="#000000" />
                      <circle cx="280" cy="28" r="9" fill="#0D928A" fillOpacity="0.25" />
                    </svg>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-medium text-black/50">
                    <span>00:00 UTC</span>
                    <span>Peak ETL Rollup Window</span>
                    <span>Live</span>
                  </div>
                </div>
                {/* Active Pipeline Health List */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded-xl border border-black/5 bg-black/[0.025] px-3 py-2.5">
                    <span className="font-mono text-xs font-semibold text-black">
                      orders_etl_prod
                    </span>
                    <span className="text-[11px] font-semibold text-[#0D928A]">
                      Healthy · 1.2s
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-[#0D928A]/25 bg-[#CBFBF1]/45 px-3 py-2.5">
                    <span className="font-mono text-xs font-semibold text-black">
                      clickstream_kafka_bus
                    </span>
                    <span className="text-[11px] font-bold text-black">Drift Flagged · 0.4s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
        2. EXECUTIVE PRODUCT & ARCHITECTURAL OVERVIEW (Section 01)
        ========================================================= */}
        <section className="space-y-12 border-t border-black/15 pt-14 sm:pt-[4.5rem]">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Oversized Magazine Section Number */}
            <div className="space-y-2 lg:col-span-3">
              <span className="block text-6xl font-black leading-none tracking-[-0.05em] text-[#0D928A] sm:text-7xl lg:text-8xl">
                01
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-black/55">
                Executive Overview
              </p>
            </div>
            {/* Two-Column Editorial Copy */}
            <div className="space-y-8 lg:col-span-9">
              <h2 className="text-3xl font-black leading-[1.08] tracking-[-0.03em] text-black sm:text-4xl lg:text-[44px]">
                Built to eliminate silent data corruption before it reaches AI workloads.
              </h2>
              <div className="grid grid-cols-1 gap-6 text-[15px] leading-[1.7] text-black/75 sm:gap-8 sm:text-base md:grid-cols-2">
                <p>
                  Datavexra is an enterprise-grade, high-throughput Data Observability and Pipeline
                  Quality platform engineered for modern data engineering teams and large-scale data
                  infrastructure. The system continuously monitors, validates, and diagnoses
                  distributed ETL/ELT workflows, data warehouses, lakehouses, and streaming event
                  buses in real time.
                </p>
                <p>
                  By performing automated schema drift detection, volume and freshness profiling,
                  distribution anomaly scoring, and root-cause lineage analysis across billions of
                  ingested telemetry events and metadata records, Datavexra maintains deterministic,
                  sub-second alerting latency across massive tabular datasets.
                </p>
              </div>
              {/* #CBFBF1 Glassmorphic Pull Quote Callout */}
              <blockquote className="relative rounded-2xl border-l-4 border-[#0D928A] bg-[#CBFBF1]/55 p-6 backdrop-blur-sm sm:p-8">
                <p className="text-lg font-semibold leading-[1.45] tracking-[-0.015em] text-black sm:text-xl">
                  “Datavexra prevents silent data corruption before it impacts downstream analytics
                  and AI workloads—by bypassing traditional CPU-to-GPU memory transfer overhead (von
                  Neumann bottlenecks) through hardware-accelerated processing pipelines.”
                </p>
                <footer className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#0D928A]">
                  NVIDIA Inception Program · Technical Application Profile
                </footer>
              </blockquote>
            </div>
          </div>
          {/* Clean 4-Metric KPI Strip */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {[
              { value: 'Sub-Second', label: 'Alerting Latency', note: 'Deterministic SLA execution' },
              { value: 'Billions', label: 'Telemetry Events', note: 'Ingested & profiled daily' },
              { value: '100%', label: 'Streaming Visibility', note: 'Logs, SQL & metadata streams' },
              { value: 'Zero', label: 'Silent Corruption', note: 'Automated lineage root-cause' },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl border border-black/10 bg-white p-6 transition-all duration-200 hover:border-[#0D928A]/50 hover:shadow-[0_16px_40px_-24px_rgba(13,146,138,0.35)]"
              >
                <p className="text-2xl font-black tracking-tight text-black sm:text-3xl">
                  {kpi.value}
                </p>
                <p className="mt-1 text-sm font-bold text-[#0D928A]">{kpi.label}</p>
                <p className="mt-1 text-xs text-black/60">{kpi.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
        3. LIVE TELEMETRY & PIPELINE QUALITY PREVIEW (Bento Showcase)
        ========================================================= */}
        <section id="telemetry" className="scroll-mt-10 space-y-8">
          <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0D928A]">
                Enterprise Console Preview
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-[-0.03em] text-black sm:text-3xl lg:text-4xl">
                Live Telemetry &amp; Pipeline Quality Records
              </h2>
            </div>
            <p className="max-w-md text-sm text-black/60">
              Select any monitored pipeline row below to inspect its schema drift signature,
              null-rate variance, and TensorRT scoring latency.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Interactive Data Table (8 cols) */}
            <div className="overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_20px_50px_-35px_rgba(0,0,0,0.2)] lg:col-span-8">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-black/10 bg-black/[0.025] text-[11px] font-bold uppercase tracking-[0.1em] text-black/60">
                      <th className="px-5 py-3.5">Pipeline Record</th>
                      <th className="px-4 py-3.5">Status</th>
                      <th className="px-4 py-3.5">Schema Drift</th>
                      <th className="px-4 py-3.5">Null-Rate Δ</th>
                      <th className="px-4 py-3.5">Freshness</th>
                      <th className="px-5 py-3.5 text-right">TensorRT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06] text-sm">
                    {PIPELINE_RECORDS.map((record) => {
                      const isSelected = record.id === selectedPipelineId;
                      return (
                        <tr
                          key={record.id}
                          onClick={() => setSelectedPipelineId(record.id)}
                          className={`cursor-pointer transition-colors ${
                            isSelected ? 'bg-[#CBFBF1]/40' : 'hover:bg-black/[0.02]'
                          }`}
                        >
                          <td className="px-5 py-4">
                            <p className="font-mono text-xs font-bold text-black sm:text-sm">
                              {record.name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-black/55">
                              {record.sourceType} · {record.eventsPerSec}
                            </p>
                          </td>
                          <td className="px-4 py-4">
                            {record.status === 'Healthy' && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#CBFBF1] px-2.5 py-1 text-xs font-bold text-[#0D928A]">
                                <CheckCircle2 className="h-3 w-3" /> Healthy
                              </span>
                            )}
                            {record.status === 'Drift Detected' && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-black px-2.5 py-1 text-xs font-bold text-white">
                                <AlertTriangle className="h-3 w-3 text-[#CBFBF1]" /> Drift Detected
                              </span>
                            )}
                            {record.status === 'Warning' && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-black/25 bg-white px-2.5 py-1 text-xs font-bold text-black">
                                Warning
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-4 text-xs font-medium text-black/80 sm:text-sm">
                            {record.schemaDrift}
                          </td>
                          <td className="px-4 py-4 font-mono text-xs text-black/80 sm:text-sm">
                            {record.nullRateVariance}
                          </td>
                          <td className="px-4 py-4 font-mono text-xs text-black/80 sm:text-sm">
                            {record.freshnessLag}
                          </td>
                          <td className="px-5 py-4 text-right font-mono text-xs font-bold text-[#0D928A] sm:text-sm">
                            {record.tensorRtLatencyMs.toFixed(1)} ms
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {/* Selected Pipeline Inspection Footer */}
              <div className="flex flex-col justify-between gap-2 border-t border-black/[0.08] bg-black/[0.02] px-5 py-4 text-xs sm:flex-row sm:items-center">
                <span className="text-black/65">
                  Active Inspector:{' '}
                  <strong className="font-mono text-black">{selectedPipeline.name}</strong> (
                  {selectedPipeline.sourceType})
                </span>
                <span className="font-semibold text-[#0D928A]">
                  Root-cause lineage verified · Automated telemetry snapshot
                </span>
              </div>
            </div>
            {/* Right: CPU vs GPU-Accelerated Latency Chart (4 cols) */}
            <div className="flex flex-col justify-between space-y-6 rounded-3xl border border-black/10 bg-white p-6 lg:col-span-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-black/55">
                  Benchmark Comparison
                </p>
                <h3 className="mt-1 text-lg font-black tracking-tight text-black">
                  Inference Latency: CPU vs GPU-Accelerated
                </h3>
                <p className="mt-1 text-xs text-black/60">
                  Concurrent multivariate statistical scoring across thousands of enterprise tables.
                </p>
              </div>
              <div className="space-y-5">
                {/* Bar 1 */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-black/70">Traditional CPU Cluster</span>
                    <span className="font-mono text-black">142.0 ms</span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
                    <div className="h-full w-[92%] rounded-full bg-black/75" />
                  </div>
                </div>
                {/* Bar 2 */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#0D928A]">RAPIDS + TensorRT (FP16)</span>
                    <span className="font-mono text-[#0D928A]">3.4 ms</span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded-full bg-[#CBFBF1]/70">
                    <div className="h-full w-[12%] rounded-full bg-[#0D928A]" />
                  </div>
                </div>
                <div className="rounded-2xl border border-[#0D928A]/20 bg-[#CBFBF1]/45 p-4">
                  <p className="text-xs font-bold text-black">Sub-Second Alerting Guarantee</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-black/70">
                    Compiled TensorRT execution engines eliminate memory thrashing and SLA
                    violations during peak overnight ETL orchestration windows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
        4. PRODUCTION CORE TECHNICAL STACK (Section 02 — Bento Grid)
        ========================================================= */}
        <section className="space-y-10 border-t border-black/15 pt-14 sm:pt-[4.5rem]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="block text-6xl font-black leading-none tracking-[-0.05em] text-[#0D928A] sm:text-7xl lg:text-8xl">
                02
              </span>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-black/55">
                Core Technical Stack
              </p>
            </div>
            <div className="lg:col-span-9">
              <h2 className="text-3xl font-black tracking-[-0.03em] text-black sm:text-4xl">
                Decoupled, GPU-native software architecture.
              </h2>
              <p className="mt-2 max-w-2xl text-base text-black/70">
                Every telemetry processing layer is engineered to minimize CPU-to-GPU memory
                transfer overhead and isolate multi-tenant execution at enterprise scale.
              </p>
            </div>
          </div>
          {/* Bento Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Bento 1: PyTorch */}
            <div className="flex flex-col justify-between space-y-6 rounded-3xl border border-black/10 bg-white p-7 transition-all duration-200 hover:border-[#0D928A]/50 sm:p-8 md:col-span-7">
              <div className="space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#CBFBF1]">
                  <Sparkles className="h-5 w-5 text-[#0D928A]" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0D928A]">
                    Deep Learning &amp; Anomaly Modeling Core
                  </p>
                  <h3 className="mt-1 text-2xl font-black tracking-tight text-black">PyTorch</h3>
                </div>
                <p className="text-sm leading-relaxed text-black/75 sm:text-[15px]">
                  Powers time-series forecasting, autoencoder-based distribution drift detection,
                  graph neural networks for lineage impact propagation, and custom loss optimization
                  across high-dimensional pipeline metrics.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  'Time-Series Forecasting',
                  'Autoencoders',
                  'Graph Neural Networks',
                  'Custom Loss Optimization',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-black/[0.04] px-3 py-1 text-xs font-semibold text-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            {/* Bento 2: Data Manipulation */}
            <div className="flex flex-col justify-between space-y-6 rounded-3xl border border-black/10 bg-[#CBFBF1]/35 p-7 transition-all duration-200 hover:border-[#0D928A]/50 sm:p-8 md:col-span-5">
              <div className="space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white">
                  <Database className="h-5 w-5 text-black" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-black/60">
                    Statistical Prototyping
                  </p>
                  <h3 className="mt-1 text-2xl font-black tracking-tight text-black">
                    NumPy · Pandas · Scikit-learn
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-black/75 sm:text-[15px]">
                  Utilized for exploratory feature engineering, baseline statistical profiling, and
                  rigorous validation testing before promoting workloads into GPU-native production
                  engines.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Feature Engineering', 'Baseline Profiling', 'Validation Testing'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-semibold text-black"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            {/* Bento 3: Containerized Deployment (Full Width) */}
            <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-black/10 bg-black p-7 text-white sm:p-10 md:col-span-12 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#0D928A]/50 bg-[#0D928A]/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#CBFBF1]">
                  <Layers className="h-3.5 w-3.5" />
                  Containerized Production Deployment
                </div>
                <h3 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                  Docker Microservices · Amazon EKS · NVIDIA Container Toolkit
                </h3>
                <p className="max-w-3xl text-sm leading-relaxed text-white/75 sm:text-base">
                  Datavexra orchestrates isolated Docker microservices via Amazon Elastic
                  Kubernetes Service (EKS), utilizing the NVIDIA Container Toolkit to expose
                  low-level GPU primitives directly to Kubernetes pods for isolated, high-density
                  multi-tenant execution.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:col-span-4">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                  <Lock className="mb-2 h-4 w-4 text-[#CBFBF1]" />
                  <p className="text-xs font-bold text-white">Multi-Tenant</p>
                  <p className="mt-0.5 text-[11px] text-white/60">Pod-level GPU isolation</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
                  <Server className="mb-2 h-4 w-4 text-[#CBFBF1]" />
                  <p className="text-xs font-bold text-white">High-Density</p>
                  <p className="mt-0.5 text-[11px] text-white/60">Amazon EKS orchestration</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
        5. NVIDIA SDK INTEGRATION MATRIX (Section 03, id="nvidia-sdk")
        ========================================================= */}
        <section
          id="nvidia-sdk"
          className="scroll-mt-10 space-y-12 border-t border-black/15 pt-14 sm:pt-[4.5rem]"
        >
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="block text-6xl font-black leading-none tracking-[-0.05em] text-[#0D928A] sm:text-7xl lg:text-8xl">
                03
              </span>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-black/55">
                SDK Integration Matrix
              </p>
            </div>
            <div className="lg:col-span-9">
              <h2 className="text-3xl font-black tracking-[-0.03em] text-black sm:text-4xl">
                Strategic alignment across the NVIDIA acceleration stack.
              </h2>
              <p className="mt-2 max-w-2xl text-base text-black/70">
                Each core observability microservice binds directly to a specialized NVIDIA SDK,
                bypassing CPU-bound dataframe and rule-engine bottlenecks.
              </p>
            </div>
          </div>
          {/* Visual Architecture Pipeline Diagram */}
          <div className="rounded-3xl border border-[#0D928A]/25 bg-[#CBFBF1]/30 p-6 sm:p-8 lg:p-10">
            <p className="mb-6 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D928A]">
              End-to-End Hardware-Accelerated Pipeline Architecture
            </p>
            <div className="flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
              {/* Step 1 */}
              <div className="flex-1 rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-black/50">
                  Ingestion
                </p>
                <p className="mt-1 text-xs font-bold text-black sm:text-sm">
                  Enterprise Data Pipeline Telemetry, Logs &amp; Metadata Streams
                </p>
              </div>
              <div className="flex flex-col items-center justify-center px-1 text-[#0D928A]">
                <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
                <span className="mt-1 max-w-[110px] text-center text-[10px] font-semibold text-black/60">
                  cuDF Profiling
                </span>
              </div>
              {/* Step 2 */}
              <div className="flex-1 rounded-2xl border-2 border-[#0D928A] bg-white p-4 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#0D928A]">
                  GPU Dataframe
                </p>
                <p className="mt-1 text-xs font-black text-black sm:text-sm">
                  NVIDIA RAPIDS Pipeline
                </p>
              </div>
              <div className="flex flex-col items-center justify-center px-1 text-[#0D928A]">
                <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
                <span className="mt-1 max-w-[110px] text-center text-[10px] font-semibold text-black/60">
                  Fingerprinting
                </span>
              </div>
              {/* Step 3 */}
              <div className="flex-1 rounded-2xl border-2 border-[#0D928A] bg-white p-4 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#0D928A]">
                  Streaming AI
                </p>
                <p className="mt-1 text-xs font-black text-black sm:text-sm">
                  NVIDIA Morpheus Framework
                </p>
              </div>
              <div className="flex flex-col items-center justify-center px-1 text-[#0D928A]">
                <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
                <span className="mt-1 max-w-[110px] text-center text-[10px] font-semibold text-black/60">
                  FP16 / INT8
                </span>
              </div>
              {/* Step 4 */}
              <div className="flex-1 rounded-2xl bg-black p-4 text-white shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#CBFBF1]">
                  Inference
                </p>
                <p className="mt-1 text-xs font-black text-white sm:text-sm">NVIDIA TensorRT</p>
              </div>
              <div className="flex flex-col items-center justify-center px-1 text-[#0D928A]">
                <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" />
              </div>
              {/* Step 5 */}
              <div className="flex-1 rounded-2xl bg-[#0D928A] p-4 text-white shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#CBFBF1]">
                  Output
                </p>
                <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                  Real-Time Observability &amp; Lineage Dashboard
                </p>
              </div>
            </div>
          </div>
          {/* Three Deep-Dive Editorial Cards: The Bottleneck vs Our Implementation */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SDK_DEEP_DIVES.map((sdk) => (
              <article
                key={sdk.id}
                className="flex flex-col justify-between space-y-6 rounded-3xl border border-black/10 bg-white p-7 transition-all duration-200 hover:border-[#0D928A]/45 hover:shadow-[0_24px_60px_-30px_rgba(13,146,138,0.28)]"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#CBFBF1]">
                      {sdk.icon}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-black/50">
                      {sdk.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black tracking-tight text-black">{sdk.title}</h3>
                    <p className="mt-0.5 text-sm font-semibold text-[#0D928A]">{sdk.subtitle}</p>
                  </div>
                  <div className="space-y-4 text-sm leading-relaxed">
                    <div className="rounded-2xl border border-black/5 bg-black/[0.03] p-4">
                      <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-black/60">
                        The Bottleneck
                      </p>
                      <p className="text-black/75">{sdk.bottleneck}</p>
                    </div>
                    <div className="rounded-2xl border border-[#0D928A]/20 bg-[#CBFBF1]/35 p-4">
                      <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#0D928A]">
                        Our Implementation
                      </p>
                      <p className="text-black/85">{sdk.implementation}</p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 border-t border-black/[0.08] pt-4">
                  {sdk.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-black/45">
                        {m.label}
                      </p>
                      <p className="mt-0.5 text-sm font-black text-black">{m.value}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* =========================================================
        6. COMPUTE & HARDWARE JUSTIFICATION (Section 04 — AWS)
        ========================================================= */}
        <section className="space-y-10 border-t border-black/15 pt-14 sm:pt-[4.5rem]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="block text-6xl font-black leading-none tracking-[-0.05em] text-[#0D928A] sm:text-7xl lg:text-8xl">
                04
              </span>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-black/55">
                AWS Infrastructure
              </p>
            </div>
            <div className="lg:col-span-9">
              <h2 className="text-3xl font-black tracking-[-0.03em] text-black sm:text-4xl">
                Compute &amp; Hardware Justification
              </h2>
              <p className="mt-2 max-w-2xl text-base text-black/70">
                Scaling Datavexra onto GPU-accelerated Amazon EC2 infrastructure to absorb
                exponential telemetry bursts during scheduled ETL rollups and incident storms.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* EC2 P4 */}
            <div className="space-y-5 rounded-3xl border border-black/10 bg-white p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-black/[0.05] px-3 py-1 text-xs font-bold text-black">
                  Training &amp; Baseline Tier
                </span>
                <Terminal className="h-5 w-5 text-black/50" />
              </div>
              <div>
                <h3 className="text-2xl font-black tracking-tight text-black sm:text-3xl">
                  Amazon EC2 P4 Instances
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#0D928A]">
                  NVIDIA A100 Tensor Core GPUs (80GB)
                </p>
              </div>
              <p className="text-sm leading-relaxed text-black/75 sm:text-[15px]">
                Utilized for distributed model training, hyperparameter tuning, and batch baseline
                recomputation across historical telemetry archives and schema snapshots.
              </p>
            </div>
            {/* EC2 P5 */}
            <div className="space-y-5 rounded-3xl border-2 border-[#0D928A] bg-[#CBFBF1]/25 p-8">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#0D928A] px-3 py-1 text-xs font-bold text-white">
                  Target Production Tier
                </span>
                <Network className="h-5 w-5 text-[#0D928A]" />
              </div>
              <div>
                <h3 className="text-2xl font-black tracking-tight text-black sm:text-3xl">
                  Amazon EC2 P5 Instances
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#0D928A]">
                  NVIDIA H100 Tensor Core GPUs · Up to 3,200 Gbps EFA
                </p>
              </div>
              <p className="text-sm leading-relaxed text-black/80 sm:text-[15px]">
                Powered by high-speed NVLink interconnects, dedicated Transformer Engine, massive
                HBM3 memory bandwidth, and GPUDirect RDMA scale-out support to execute
                high-parameter graph and time-series models concurrently without Out-Of-Memory (OOM)
                faults.
              </p>
            </div>
          </div>
          {/* Technical Justification Block */}
          <div className="flex flex-col items-start gap-5 rounded-2xl border border-black/10 bg-black/[0.025] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#CBFBF1]">
              <ShieldCheck className="h-6 w-6 text-[#0D928A]" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-black text-black">
                AWS Activate &amp; NVIDIA Inception Synergy
              </h4>
              <p className="text-sm leading-relaxed text-black/75">
                AWS Activate credits accessed through the NVIDIA Inception Program directly
                subsidize Datavexra’s migration to the H100 production tier, ensuring predictable
                alerting latency and zero OOM failures during enterprise-scale incident storms.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
        7. ADVANCED TECHNOLOGY ROADMAP (Section 05 — Q1–Q2 Plan)
        ========================================================= */}
        <section className="space-y-10 border-t border-black/15 pt-14 sm:pt-[4.5rem]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="block text-6xl font-black leading-none tracking-[-0.05em] text-[#0D928A] sm:text-7xl lg:text-8xl">
                05
              </span>
              <p className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-black/55">
                Q1–Q2 Roadmap
              </p>
            </div>
            <div className="lg:col-span-9">
              <h2 className="text-3xl font-black tracking-[-0.03em] text-black sm:text-4xl">
                Deepening alignment with NVIDIA AI Enterprise.
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Q1 */}
            <div className="space-y-4 rounded-3xl border border-black/10 bg-white p-8 transition-all duration-200 hover:border-[#0D928A]/50">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-[#0D928A]">
                <GitBranch className="h-4 w-4" />
                Q1 Milestone
              </div>
              <h3 className="text-2xl font-black tracking-tight text-black">
                NVIDIA Triton Inference Server
              </h3>
              <p className="text-sm leading-relaxed text-black/75 sm:text-[15px]">
                Transitioning our TensorRT runtime engines to Triton Inference Server to enable
                dynamic batching, concurrent multi-model execution, and intelligent multi-GPU memory
                allocation across heterogeneous AWS GPU clusters.
              </p>
            </div>
            {/* Q2 */}
            <div className="space-y-4 rounded-3xl border border-black/10 bg-white p-8 transition-all duration-200 hover:border-[#0D928A]/50">
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-[#0D928A]">
                <Layers className="h-4 w-4" />
                Q2 Milestone
              </div>
              <h3 className="text-2xl font-black tracking-tight text-black">
                NVIDIA NIM (Inference Microservices)
              </h3>
              <p className="text-sm leading-relaxed text-black/75 sm:text-[15px]">
                Packaging custom drift-detection and root-cause summarization models into
                containerized NIM blueprints, standardizing customer-side VPC/on-premise deployments
                and significantly reducing cold-start scaling times on cloud infrastructure.
              </p>
            </div>
          </div>
        </section>

        {/* =========================================================
        8. FINAL CTA SECTION (Editorial Back-Cover Feature)
        ========================================================= */}
        <section className="relative overflow-hidden rounded-[32px] border border-[#0D928A]/25 bg-gradient-to-br from-white via-[#CBFBF1]/45 to-[#CBFBF1]/90 p-10 text-center shadow-[0_30px_80px_-40px_rgba(13,146,138,0.35)] sm:p-14 lg:p-[4.5rem]">
          <div className="mx-auto max-w-3xl space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0D928A]">
              Production-Scale Data Observability
            </p>
            <h2 className="text-3xl font-black leading-[1.06] tracking-[-0.03em] text-black sm:text-5xl">
              Deploy GPU-accelerated pipeline quality across your enterprise stack.
            </h2>
            <p className="text-base leading-relaxed text-black/75 sm:text-lg">
              Eliminate silent data corruption, accelerate anomaly scoring with NVIDIA RAPIDS and
              TensorRT, and protect downstream AI workloads at scale.
            </p>
            {/* Exactly Two Required Final CTA Buttons */}
            <div className="flex flex-col items-stretch justify-center gap-4 pt-4 sm:flex-row sm:items-center">
              <Link
                to="/#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D928A] px-8 py-4 text-base font-semibold tracking-tight text-white shadow-[0_12px_30px_-10px_rgba(13,146,138,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0a7a73]"
              >
                Pricing plan
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-black px-8 py-4 text-base font-semibold tracking-tight text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black/85"
              >
                Contact us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
