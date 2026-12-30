import { Star } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import { reviews } from '../data/content.js';

export default function ClientReviews() {
  return (
    <section id="reviews" className="cv-auto border-y border-slate-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-teal-dark">
              Client Reviews
            </p>
            <h2 className="mt-4 text-3xl text-navy sm:text-4xl">Built for Data Teams.</h2>
            <p className="mt-3 text-base text-slate-600">
              See how engineering teams can organize pipeline records, quality checks, and incidents with Datavexra. 
            </p>
          </div>
          <div className="inline-flex items-center gap-3 self-start rounded-full border border-slate-200 bg-cloud px-4 py-2 md:self-auto">
            <div className="flex items-center gap-0.5 text-amber-400" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} className="fill-current" />
              ))}
            </div>
            <span className="text-sm font-bold text-navy">5.0</span>
            <span className="text-xs text-slate-500">team rating</span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={review.key} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-cloud p-6 transition hover:border-teal/40 hover:shadow-sm">
                <div>
                  <div
                    className="flex items-center gap-0.5 text-amber-400"
                    role="img"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[...Array(review.rating)].map((_, idx) => (
                      <Star key={idx} size={16} className="fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-slate-200/80 pt-5">
                  <img
                    src={review.image}
                    alt={`${review.name}, ${review.role} at ${review.company}`}
                    width={review.width}
                    height={review.height}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-12 shrink-0 rounded-full object-cover object-top ring-2 ring-teal-soft"
                  />
                  <div>
                    <p className="text-sm font-bold text-navy">{review.name}</p>
                    <p className="text-xs text-slate-500">
                      {review.role}, {review.company}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Representative sample testimonials shown for layout preview.
        </p>
      </div>
    </section>
  );
}
