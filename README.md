# Datavexra Landing Page

A React, Vite and Tailwind CSS landing page for Datavexra, a data observability and pipeline quality platform.

## Project layout

```
datavexra-landing/
├── frontend/          React + Vite landing page
│   ├── public/
│   ├── src/
│   │   ├── components/  Navbar, Footer, Logo, Reveal, DashboardPreview
│   │   ├── data/        Copy, features, steps and plan data (edit prices here)
│   │   ├── pages/       About, Checkout Success/Cancel, Privacy Policy and Terms
│   │   └── sections/    Hero, About, Features, HowItWorks, Pricing
│   └── package.json
├── server/            Node.js + Express Stripe Checkout & webhook server
│   ├── .env.example   Environment variable template
│   ├── index.js       API routes (/api/create-checkout-session, /api/webhook)
│   ├── plans.js       Authoritative server-side plan catalog & prices
│   └── package.json
├── .gitignore
└── README.md
```

## Local setup on Windows

1. Install Node.js 18 or newer from https://nodejs.org (LTS is recommended).
2. Open PowerShell or Command Prompt and go to the project root:

   ```powershell
   cd datavexra-landing
   ```

3. Install dependencies for the root, frontend and server:

   ```powershell
   npm install
   npm --prefix frontend install
   npm --prefix server install
   ```

4. Start the frontend and backend together:

   ```powershell
   npm run dev
   ```

   Open http://localhost:5173 in your browser. The contact form posts to `/api/contact`, which Vite proxies to the backend on http://localhost:4242. If the backend is not running, the form automatically falls back to sending directly to Formspree, so the contact form still works; running both servers is recommended so Turnstile tokens are verified server-side. Use `npm --prefix frontend run dev` and `npm --prefix server run dev` in separate terminals if you prefer running them individually.

5. Create a production build:

   ```powershell
   npm run build
   ```

   The output is written to `frontend\dist`. To preview it locally, run `npm run preview`.

## Stripe payment setup

1. Go to the `server` folder and install dependencies:

   ```powershell
   cd datavexra-landing\server
   npm install
   ```

2. Copy `server\.env.example` to `server\.env` and add your Stripe test secret key (`sk_test_...`) from https://dashboard.stripe.com/test/apikeys.

   ```powershell
   Copy-Item .env.example .env
   ```

   Optionally, set `STRIPE_PRICE_STARTER_MONTHLY`, `STRIPE_PRICE_STARTER_YEARLY`, `STRIPE_PRICE_PROFESSIONAL_MONTHLY`, and `STRIPE_PRICE_PROFESSIONAL_YEARLY` to pre-created Stripe Price IDs. If left blank, Checkout uses the server-side catalog in `server/plans.js` via inline `price_data`.

3. Start the payment server (port `4242`):

   ```powershell
   npm run dev
   ```

4. In a second terminal, start the frontend (`http://localhost:5173`). Vite proxies `/api` requests to `http://localhost:4242`.

5. (Optional) Forward Stripe webhooks locally using the Stripe CLI:

   ```powershell
   stripe listen --forward-to localhost:4242/api/webhook
   ```

   Copy the printed `whsec_...` signing secret into `STRIPE_WEBHOOK_SECRET` in `server\.env`.

## Contact form setup (Cloudflare Turnstile + Formspree)

The contact form is protected by Cloudflare Turnstile and delivered through your Formspree endpoint.

1. In `frontend\.env` (copy from `frontend\.env.example` if it is missing), set the public site key:

   ```powershell
   VITE_TURNSTILE_SITE_KEY=your_turnstile_site_key
   ```

2. In `server\.env`, set the secret key and Formspree endpoint:

   ```powershell
   TURNSTILE_SECRET_KEY=your_turnstile_secret_key
   FORMSPREE_ENDPOINT=https://formspree.io/f/xvkrlwkr
   ```

3. Start the backend (`cd server; npm run dev`) and the frontend (`cd frontend; npm run dev`). The browser sends the form to `/api/contact`, the server verifies the Turnstile token with Cloudflare, and then forwards the message to Formspree. The secret key never reaches the browser.

   If `/api/contact` is unavailable (for example on static Apache hosting or `npm run preview`), the browser automatically falls back to posting the form directly to Formspree form `xvkrlwkr`. That keeps the form working without a Node server, but the Turnstile token is then only checked in the browser rather than verified server-side, so deploying the backend is still recommended for stronger spam protection. Override the fallback endpoint with `VITE_CONTACT_FORM_ENDPOINT` if needed (defaults to `https://formspree.io/f/xvkrlwkr`).

4. In the Cloudflare Turnstile dashboard, add every hostname that serves the form (for example `localhost` for development and your production domain). Restart the Vite dev server after changing `frontend\.env`.

## Newsletter form (Formspree React)

The footer newsletter signup uses `@formspree/react` with Formspree form ID `xbgywpyj` (see `frontend/src/components/Footer.jsx`). Submissions go directly from the browser to `https://formspree.io/f/xbgywpyj` with the subject "Newsletter subscription", so no server route or secret key is needed. Make sure that form is activated in Formspree and has the correct notification email configured.

## Notes

- Prices and plan limits in `frontend/src/data/content.js` and `server/plans.js` are demonstration values. Always keep them in sync; the server is the source of truth for amounts charged.
- For production, deploy the `server` app behind HTTPS, set `CLIENT_URL` in `server/.env` to your frontend domain, and set `VITE_API_BASE_URL` in `frontend/.env` to your backend URL.
- The contact form is protected by Cloudflare Turnstile and submits to the Express route `/api/contact`, which verifies the token and forwards the message to Formspree form `xvkrlwkr` (see `frontend/src/sections/Contact.jsx` and `server/index.js`).
- The footer newsletter form uses `@formspree/react` with Formspree form `xbgywpyj` (see `frontend/src/components/Footer.jsx`).
- The Login button opens an email to contact@datavexra.com until authentication is added.
- The dashboard in the hero is a product preview that uses sample data.
- The Privacy Policy and Terms pages are placeholders. Replace them with legal text reviewed by counsel before launch.
