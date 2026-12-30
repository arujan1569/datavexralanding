import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta.js';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');

function formatAmount(amount, currency = 'usd') {
  if (typeof amount !== 'number') return null;
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.toUpperCase(),
    }).format(amount / 100);
  } catch {
    return `$${(amount / 100).toFixed(2)}`;
  }
}

export default function SuccessPage() {
  usePageMeta({
    title: 'Payment Successful | Datavexra',
    description: 'Your Datavexra subscription payment has been confirmed.',
    path: '/checkout/success',
  });

  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const [state, setState] = useState({
    loading: Boolean(sessionId),
    session: null,
    error: '',
  });

  useEffect(() => {
    if (!sessionId) return;

    let cancelled = false;
    fetch(`${API_BASE}/api/checkout-session/${encodeURIComponent(sessionId)}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || 'Could not load payment receipt.');
        }
        return data;
      })
      .then((session) => {
        if (!cancelled) {
          setState({ loading: false, session, error: '' });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setState({
            loading: false,
            session: null,
            error: err.message || 'Could not verify checkout session.',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const { loading, session, error } = state;

  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
          {loading ? (
            <div className="flex flex-col items-center py-6">
              <Loader2 size={36} className="animate-spin text-teal" aria-hidden="true" />
              <h1 className="mt-4 text-2xl text-navy">Confirming your payment…</h1>
              <p className="mt-2 text-sm text-slate-600">
                Please wait while we verify your Stripe checkout session.
              </p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                <AlertCircle size={30} aria-hidden="true" />
              </div>
              <h1 className="mt-5 text-2xl text-navy">Payment Received</h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                We couldn&apos;t load the live receipt details right now ({error}). If you
                completed checkout on Stripe, your confirmation email will arrive shortly.
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-soft text-teal-dark">
                <CheckCircle2 size={30} aria-hidden="true" />
              </div>
              <h1 className="mt-5 text-3xl text-navy">Payment Successful</h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Thank you for subscribing to Datavexra. Your payment has been confirmed by
                Stripe.
              </p>

              {session && (
                <dl className="mt-8 w-full divide-y divide-slate-100 rounded-xl border border-slate-200 bg-cloud/60 text-left text-sm">
                  {session.planName && (
                    <div className="flex justify-between px-4 py-3">
                      <dt className="text-slate-500">Plan</dt>
                      <dd className="font-semibold text-navy">
                        {session.planName}
                        {session.billing ? ` (${session.billing})` : ''}
                      </dd>
                    </div>
                  )}
                  {typeof session.amountTotal === 'number' && (
                    <div className="flex justify-between px-4 py-3">
                      <dt className="text-slate-500">Amount paid</dt>
                      <dd className="font-semibold tabular-nums text-navy">
                        {formatAmount(session.amountTotal, session.currency)}
                      </dd>
                    </div>
                  )}
                  {session.customerEmail && (
                    <div className="flex justify-between px-4 py-3">
                      <dt className="text-slate-500">Receipt email</dt>
                      <dd className="font-medium text-navy">{session.customerEmail}</dd>
                    </div>
                  )}
                  <div className="flex justify-between px-4 py-3">
                    <dt className="text-slate-500">Status</dt>
                    <dd className="font-semibold capitalize text-teal-dark">
                      {session.paymentStatus || session.status || 'Paid'}
                    </dd>
                  </div>
                </dl>
              )}
            </div>
          )}

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/" className="btn-primary">
              Back to home
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/#pricing" className="btn-secondary">
              View plans
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
