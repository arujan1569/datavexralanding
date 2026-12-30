import { useEffect, useState } from 'react';
import { Play, Pause, X, Clock, CheckCircle2, Layers } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';

// Replace with your local video path (e.g. '/videos/demo.mp4') or a YouTube embed URL.
const DEMO_VIDEO_URL = '';

const walkthroughSlides = [
  {
    title: 'Pipeline Overview',
    caption: 'Track active runs, stages and health across every registered pipeline.',
    image: '/images/18-1280.webp',
  },
  {
    title: 'Data Source Catalog',
    caption: 'Keep warehouses, APIs and file sources organized in one shared record.',
    image: '/images/data-source-management.webp',
  },
  {
    title: 'Quality Checks',
    caption: 'Spot passed and failed validation rules tied directly to each run.',
    image: '/images/data-quality-checks.webp',
  },
  {
    title: 'Incident Resolution',
    caption: 'Assign owners, log corrective actions and close issues cleanly.',
    image: '/images/incident-management.webp',
  },
];

const highlights = [
  { label: '2 min walkthrough', icon: Clock },
  { label: 'Full pipeline lifecycle', icon: Layers },
  { label: 'No signup needed', icon: CheckCircle2 },
];

export default function DemoVideo() {
  const [open, setOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!open || DEMO_VIDEO_URL || !playing) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % walkthroughSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [open, playing]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const openDemo = () => {
    setSlideIndex(0);
    setPlaying(true);
    setOpen(true);
  };

  const activeSlide = walkthroughSlides[slideIndex];
  const isEmbed = DEMO_VIDEO_URL.includes('youtube.com') || DEMO_VIDEO_URL.includes('vimeo.com');

  return (
    <section id="demo" className="bg-navy py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center rounded-full bg-teal/20 px-3 py-1 text-xs font-bold text-teal-soft">
            Product demo
          </p>
          <h2 className="mt-4 text-3xl text-white sm:text-4xl">See Datavexra in Action.</h2>
          <p className="mt-3 text-base text-slate-300">
            See how data teams can register sources, track pipeline runs, and follow incidents to resolution in one workspace. 
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-navy-800 p-2 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.65)] sm:p-3">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-slate-900">
              <picture className="block h-full w-full">
                <source
                  type="image/webp"
                  srcSet="/images/18-640.webp 640w, /images/18-1280.webp 1280w, /images/18-1920.webp 1920w"
                  sizes="(min-width: 1280px) 1200px, (min-width: 640px) 92vw, 94vw"
                />
                <img
                  src="/images/18.jpg"
                  alt="Datavexra product demo preview"
                  width="1920"
                  height="1080"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-75"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/25 to-transparent" />

              <button
                type="button"
                onClick={openDemo}
                aria-label="Play Datavexra demo video"
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 focus:outline-none"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-dark text-white shadow-[0_0_0_10px_rgba(13,148,136,0.28)] transition duration-300 group-hover:scale-110 group-hover:bg-[#115E59] sm:h-24 sm:w-24">
                  <Play size={34} className="ml-1 fill-current" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-navy/80 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
                  Watch 2-minute overview
                </span>
              </button>
            </div>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-300">
            {highlights.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon size={16} className="text-teal-soft" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Datavexra product demo"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-navy shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-sm font-bold text-white">
                  {DEMO_VIDEO_URL ? 'Datavexra Product Demo' : activeSlide.title}
                </p>
                {!DEMO_VIDEO_URL && (
                  <p className="text-xs text-slate-400">
                    Interactive walkthrough preview ({slideIndex + 1} / {walkthroughSlides.length})
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close demo"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {DEMO_VIDEO_URL ? (
              isEmbed ? (
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={DEMO_VIDEO_URL}
                    title="Datavexra product demo video"
                    className="h-full w-full"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <video
                  src={DEMO_VIDEO_URL}
                  controls
                  autoPlay
                  className="aspect-video w-full bg-black"
                />
              )
            ) : (
              <div>
                <div className="relative aspect-video overflow-hidden bg-slate-900">
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.title}
                    width="1280"
                    height="720"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/95 via-navy/60 to-transparent p-5 sm:p-6">
                    <p className="text-base font-bold text-white sm:text-lg">
                      {activeSlide.title}
                    </p>
                    <p className="mt-1 text-sm text-slate-200">{activeSlide.caption}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    {walkthroughSlides.map((slide, idx) => (
                      <button
                        key={slide.title}
                        type="button"
                        onClick={() => {
                          setSlideIndex(idx);
                          setPlaying(false);
                        }}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                          idx === slideIndex
                            ? 'bg-teal-dark text-white'
                            : 'bg-white/10 text-slate-300 hover:bg-white/20'
                        }`}
                      >
                        {idx + 1}. {slide.title}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/10"
                  >
                    {playing ? (
                      <>
                        <Pause size={14} aria-hidden="true" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play size={14} aria-hidden="true" />
                        Play
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
