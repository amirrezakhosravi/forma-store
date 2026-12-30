# Forma Store

A responsive storefront concept for considered desk and home objects. The purchase flow is built around the Yekpay Sandbox: checkout data is submitted to a server route, the buyer is redirected to the provider, and the callback is verified server-side before a success state is shown.

## Included

- Product catalogue with category filters
- Persistent cart with quantity controls and order summary
- Customer and shipping details at checkout
- Yekpay Sandbox request, redirect, callback, and verification routes
- Payment success, failure, and cancellation result states
- Responsive desktop and mobile layouts

The catalogue is sample data and prices are in EUR. The project is a portfolio demo; it does not process live payments.

## Yekpay Sandbox setup

Copy the example environment file and add your sandbox merchant ID:

```bash
cp .env.example .env.local
```

Set `YEKPAY_MERCHANT_ID`, `YEKPAY_CALLBACK_URL`, and `APP_URL`. These values are read only by server routes. The callback URL must be reachable by Yekpay. For local callback testing, use a public HTTPS tunnel and set both URLs to that public address. Never commit `.env.local` or share the merchant ID publicly.

The sandbox documentation lists these test cards:

- Successful transaction: `4022771122223334`
- Unsuccessful transaction: `5269552233334445`
- Expiration: `2028/12`; CVC: `000`

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js App Router and React
- TypeScript
- Tailwind CSS 4 with custom responsive CSS
- Yekpay Sandbox HTTP API
