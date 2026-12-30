import { Link, useSearchParams } from 'react-router-dom';
import { XCircle, ArrowLeft } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta.js';

export default function CancelPage() {
  usePageMeta({
    title: 'Checkout Canceled | Datavexra',
    description: 'Your Datavexra checkout was canceled and no payment was charged.',
    path: '/checkout/cancel',
  });

  const [searchParams] = useSearchParams();
  const plan = searchParams.get('plan');
  const billing = searchParams.get('billing');

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-600">
            <XCircle size={30} aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-3xl text-navy">Checkout Canceled</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            No payment was charged
            {plan ? ` for the ${plan}${billing ? ` (${billing})` : ''} plan` : ''}. You can
            return to the pricing section whenever you&apos;re ready.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/#pricing" className="btn-primary">
              <ArrowLeft size={16} aria-hidden="true" />
              Return to pricing
            </Link>
            <Link to="/" className="btn-secondary">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
