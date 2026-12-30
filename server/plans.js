// Authoritative server-side plan catalog.
// Never trust prices sent from the browser.

export const PLANS = {
  starter: {
    key: 'starter',
    name: 'Starter',
    description: 'For small teams documenting their first pipelines.',
    currency: 'usd',
    monthly: {
      unitAmount: 1900, // $19.00 / month
      interval: 'month',
      intervalCount: 1,
      priceIdEnv: 'STRIPE_PRICE_STARTER_MONTHLY',
    },
    yearly: {
      unitAmount: 1500 * 12, // $15.00 / month billed yearly ($180.00 / year)
      interval: 'year',
      intervalCount: 1,
      priceIdEnv: 'STRIPE_PRICE_STARTER_YEARLY',
    },
  },
  professional: {
    key: 'professional',
    name: 'Professional',
    description: 'For data teams managing several sources and incidents.',
    currency: 'usd',
    monthly: {
      unitAmount: 4900, // $49.00 / month
      interval: 'month',
      intervalCount: 1,
      priceIdEnv: 'STRIPE_PRICE_PROFESSIONAL_MONTHLY',
    },
    yearly: {
      unitAmount: 3900 * 12, // $39.00 / month billed yearly ($468.00 / year)
      interval: 'year',
      intervalCount: 1,
      priceIdEnv: 'STRIPE_PRICE_PROFESSIONAL_YEARLY',
    },
  },
};

export const VALID_BILLING_PERIODS = ['monthly', 'yearly'];
