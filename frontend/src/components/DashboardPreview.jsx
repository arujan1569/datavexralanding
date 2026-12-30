export default function DashboardPreview() {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.28)] sm:p-3">
      <img
        src="/images/hero.webp"
        alt="Data analyst working with connected pipeline, quality and reporting insights"
        width="500"
        height="500"
        fetchpriority="high"
        decoding="async"
        className="w-full rounded-xl object-cover"
      />
      <figcaption className="sr-only">
        Product preview illustration of the Datavexra data observability dashboard.
      </figcaption>
    </figure>
  );
}
