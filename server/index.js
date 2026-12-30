import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Stripe from 'stripe';
import { PLANS, VALID_BILLING_PERIODS } from './plans.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 4242;
const CLIENT_URL = (process.env.CLIENT_URL || 'http://localhost:5173').replace(/\/+$/, '');

const secretKey = process.env.STRIPE_SECRET_KEY || '';
const isStripeConfigured =
  secretKey.startsWith('sk_') && !secretKey.includes('replace_with_your_secret_key');

const stripe = isStripeConfigured ? new Stripe(secretKey) : null;

const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY || '';
const isTurnstileConfigured =
  TURNSTILE_SECRET_KEY.length > 0 && !TURNSTILE_SECRET_KEY.includes('replace_with');
const FORMSPREE_ENDPOINT =
  process.env.FORMSPREE_ENDPOINT || 'https://formspree.io/f/xvkrlwkr';
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || 'support@datavexra.com';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_LIMITS = { name: 100, email: 254, company: 200, message: 5000 };

function trimmedString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

app.use(
  cors({
    origin: CLIENT_URL,
    methods: ['GET', 'POST'],
  })
);

/**
 * Stripe Webhook endpoint.
 * Must use express.raw() BEFORE express.json() so signature verification succeeds.
 */
app.post('/api/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  if (!stripe) {
    return res.status(503).json({ error: 'Stripe is not configured on the server.' });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const sig = req.headers['stripe-signature'];

  if (!webhookSecret || webhookSecret.includes('replace_with_your_webhook_secret')) {
    console.warn('[webhook] STRIPE_WEBHOOK_SECRET is not set; ignoring webhook verification.');
    return res.status(400).send('Webhook secret is not configured.');
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    console.error('[webhook] Signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object;
      console.log(
        `[webhook] Checkout completed: session=${session.id} plan=${session.metadata?.planKey} billing=${session.metadata?.billing} email=${session.customer_details?.email}`
      );
      // TODO: Provision customer account / store subscription in your database here.
      break;
    }
    case 'invoice.payment_succeeded': {
      const invoice = event.data.object;
      console.log(`[webhook] Invoice paid: id=${invoice.id} amount=${invoice.amount_paid}`);
      break;
    }
    case 'invoice.payment_failed': {
      const invoice = event.data.object;
      console.warn(`[webhook] Invoice payment failed: id=${invoice.id}`);
      break;
    }
    case 'customer.subscription.deleted': {
      const subscription = event.data.object;
      console.log(`[webhook] Subscription canceled: id=${subscription.id}`);
      // TODO: Downgrade or revoke workspace access in your database here.
      break;
    }
    default:
      console.log(`[webhook] Unhandled event type: ${event.type}`);
  }

  return res.json({ received: true });
});

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    stripeConfigured: isStripeConfigured,
    turnstileConfigured: isTurnstileConfigured,
  });
});

/**
 * Contact form endpoint.
 * Verifies the Cloudflare Turnstile token server-side, then forwards the
 * message to Formspree so the Turnstile secret never reaches the browser.
 */
app.post('/api/contact', async (req, res) => {
  const body = req.body || {};
  const name = trimmedString(body.name);
  const email = trimmedString(body.email);
  const company = trimmedString(body.company);
  const message = trimmedString(body.message);
  const turnstileToken = trimmedString(body.turnstileToken);

  const errors = [];

  if (!name) errors.push({ field: 'name', message: 'Please enter your name.' });
  else if (name.length > FIELD_LIMITS.name)
    errors.push({ field: 'name', message: 'Name is too long.' });

  if (!email) errors.push({ field: 'email', message: 'Please enter your email address.' });
  else if (email.length > FIELD_LIMITS.email || !EMAIL_PATTERN.test(email))
    errors.push({ field: 'email', message: 'Please enter a valid email address.' });

  if (company.length > FIELD_LIMITS.company)
    errors.push({ field: 'company', message: 'Company name is too long.' });

  if (!message) errors.push({ field: 'message', message: 'Please enter a message.' });
  else if (message.length > FIELD_LIMITS.message)
    errors.push({ field: 'message', message: 'Message is too long.' });

  if (errors.length) {
    return res.status(400).json({ error: 'Please correct the highlighted fields.', errors });
  }

  if (!turnstileToken) {
    const captchaMessage = 'Please complete the human verification.';
    return res.status(400).json({
      error: captchaMessage,
      errors: [{ field: '_captcha', message: captchaMessage }],
    });
  }

  if (!isTurnstileConfigured) {
    console.error('[contact] TURNSTILE_SECRET_KEY is not configured on the server.');
    return res.status(503).json({
      error: 'Contact form verification is not configured on the server yet.',
    });
  }

  try {
    const verifyParams = new URLSearchParams({
      secret: TURNSTILE_SECRET_KEY,
      response: turnstileToken,
    });

    const verifyResponse = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: verifyParams,
    });

    const verifyResult = await verifyResponse.json().catch(() => ({}));

    if (!verifyResponse.ok || !verifyResult.success) {
      console.warn(
        '[contact] Turnstile verification failed:',
        verifyResult['error-codes'] || verifyResponse.status
      );
      const captchaMessage = 'Human verification failed. Please try again.';
      return res.status(400).json({
        error: captchaMessage,
        errors: [{ field: '_captcha', message: captchaMessage }],
      });
    }
  } catch (err) {
    console.error('[contact] Turnstile verification error:', err.message);
    return res.status(502).json({
      error: 'Could not verify the captcha right now. Please try again.',
    });
  }

  try {
    const formspreeResponse = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        company,
        message,
        _replyto: email,
        _subject: 'New Datavexra website enquiry',
      }),
    });

    const rawBody = await formspreeResponse.text();
    let formspreeData = {};
    try {
      formspreeData = rawBody ? JSON.parse(rawBody) : {};
    } catch {
      formspreeData = {};
    }

    if (!formspreeResponse.ok) {
      console.error(
        '[contact] Formspree error:',
        formspreeResponse.status,
        Array.isArray(formspreeData.errors) ? JSON.stringify(formspreeData.errors) : rawBody.slice(0, 300)
      );

      const forwardedErrors = Array.isArray(formspreeData.errors)
        ? formspreeData.errors
            .filter((item) => item && (item.field || item.message))
            .map((item) => ({
              field: item.field || '_form',
              message: item.message || 'Please check this field and try again.',
            }))
        : [];

      return res.status(formspreeResponse.status >= 500 ? 502 : 400).json({
        error: forwardedErrors.length ? undefined : formspreeData.error || 'Could not send your message.',
        errors: forwardedErrors.length
          ? forwardedErrors
          : [
              {
                field: '_form',
                message: `Could not send your message right now. Please try again or email ${SUPPORT_EMAIL}.`,
              },
            ],
      });
    }

    return res.json({ ok: true });
  } catch (err) {
    console.error('[contact] Formspree request failed:', err.message);
    return res.status(502).json({
      error: `Could not send your message right now. Please try again or email ${SUPPORT_EMAIL}.`,
    });
  }
});

app.get('/api/plans', (_req, res) => {
  const list = Object.values(PLANS).map((plan) => ({
    key: plan.key,
    name: plan.name,
    description: plan.description,
    currency: plan.currency,
    monthlyAmount: plan.monthly.unitAmount,
    yearlyAmount: plan.yearly.unitAmount,
  }));
  res.json({ plans: list });
});

app.post('/api/create-checkout-session', async (req, res) => {
  if (!stripe) {
    return res.status(503).json({
      error:
        'Stripe is not configured yet. Add a valid STRIPE_SECRET_KEY in server/.env and restart the server.',
    });
  }

  const { planKey, billing } = req.body || {};

  if (!planKey || !Object.prototype.hasOwnProperty.call(PLANS, planKey)) {
    return res.status(400).json({ error: 'Invalid plan selected.' });
  }

  if (!billing || !VALID_BILLING_PERIODS.includes(billing)) {
    return res.status(400).json({ error: 'Invalid billing period selected.' });
  }

  const plan = PLANS[planKey];
  const priceConfig = plan[billing];
  const configuredPriceId = process.env[priceConfig.priceIdEnv];

  const lineItem = configuredPriceId
    ? { price: configuredPriceId, quantity: 1 }
    : {
        price_data: {
          currency: plan.currency,
          unit_amount: priceConfig.unitAmount,
          recurring: {
            interval: priceConfig.interval,
            interval_count: priceConfig.intervalCount,
          },
          product_data: {
            name: `Datavexra ${plan.name} (${billing})`,
            description: plan.description,
          },
        },
        quantity: 1,
      };

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [lineItem],
      allow_promotion_codes: true,
      billing_address_collection: 'auto',
      success_url: `${CLIENT_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CLIENT_URL}/checkout/cancel?plan=${encodeURIComponent(plan.key)}&billing=${encodeURIComponent(billing)}`,
      metadata: {
        planKey: plan.key,
        planName: plan.name,
        billing,
      },
      subscription_data: {
        metadata: {
          planKey: plan.key,
          planName: plan.name,
          billing,
        },
      },
    });

    return res.json({ id: session.id, url: session.url });
  } catch (err) {
    console.error('[checkout] Error creating session:', err.message);
    return res.status(500).json({
      error: 'Unable to start checkout session. Please try again.',
    });
  }
});

app.get('/api/checkout-session/:sessionId', async (req, res) => {
  if (!stripe) {
    return res.status(503).json({
      error: 'Stripe is not configured on the server.',
    });
  }

  const { sessionId } = req.params;
  if (!sessionId || !sessionId.startsWith('cs_')) {
    return res.status(400).json({ error: 'Invalid checkout session ID.' });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return res.json({
      id: session.id,
      status: session.status,
      paymentStatus: session.payment_status,
      customerEmail: session.customer_details?.email || null,
      amountTotal: session.amount_total,
      currency: session.currency,
      planName: session.metadata?.planName || null,
      billing: session.metadata?.billing || null,
    });
  } catch (err) {
    console.error('[checkout] Error retrieving session:', err.message);
    return res.status(404).json({ error: 'Checkout session not found.' });
  }
});

app.listen(PORT, () => {
  console.log(`Datavexra payment server listening on http://localhost:${PORT}`);
  if (!isStripeConfigured) {
    console.warn(
      'Notice: STRIPE_SECRET_KEY is not configured. Copy server/.env.example to server/.env and add your Stripe test key.'
    );
  }
});
