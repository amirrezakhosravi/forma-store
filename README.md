# Forma Store

**A considered home and desk objects storefront with an end-to-end Yekpay Sandbox checkout flow.**

Forma is a portfolio project for exploring the complete online purchase journey: product discovery, cart management, customer and shipping details, payment handoff, and verified payment results.

[Open the live demo](https://forma-store-three.vercel.app) · [Yekpay API documentation](https://docs.yekpay.com/fa/)

> **Sandbox only.** The catalogue and prices are sample data. This project does not accept live payments or fulfil real orders.

## Shopping experience

- Responsive storefront with product categories and considered product artwork
- Cart with quantity controls and browser persistence
- Checkout form for contact and shipping information
- EUR pricing and an order summary
- Clear payment result screens for success, failure, and cancellation

## Yekpay integration

The merchant ID stays on the server. The browser sends the cart and checkout details to a Next.js Route Handler; the server validates product IDs and quantities, calculates the amount from the local catalogue, requests a Yekpay Sandbox transaction, and redirects the shopper to the returned payment URL.

Yekpay returns the shopper to the callback route. The route handles unsuccessful callbacks directly and verifies eligible transactions with Yekpay before displaying a successful result. The app does not treat a browser redirect alone as proof of payment.

### Sandbox test cards

Use these values on the Yekpay Sandbox payment page. The cardholder names and outcomes are from the [official Yekpay test-card list](https://docs.yekpay.com/fa/#78e6250fe9).

| Cardholder | Card number | Expiry | CVC | Expected result |
| --- | --- | --- | --- | --- |
| David Doe | `4022771122223334` | `2028/12` | `000` | Successful transaction |
| John Doe | `5269552233334445` | `2028/12` | `000` | Unsuccessful transaction |

### Environment variables

Create a local environment file:

```bash
cp .env.example .env.local
```

Set these values in `.env.local`:

```dotenv
YEKPAY_MERCHANT_ID=your_sandbox_merchant_id
YEKPAY_CALLBACK_URL=https://your-public-domain.example/api/payment/callback
APP_URL=https://your-public-domain.example
```

Yekpay must be able to reach `YEKPAY_CALLBACK_URL`. For local payment tests, expose the local app through an HTTPS tunnel and use that tunnel URL for both callback variables. On Vercel, add the same values under **Project Settings → Environment Variables**, select the needed deployment environments, and redeploy after changing them.

Keep the real merchant ID in `.env.local` or the hosting provider’s environment settings. Do not put it in `.env.example`, commit it, or expose it through a `NEXT_PUBLIC_` variable.

## Run locally

Requirements: Node.js 22+ and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js App Router and React
- TypeScript
- Tailwind CSS 4 with custom responsive styling
- Yekpay Sandbox HTTP API

## Project structure

```text
src/app/                         Storefront, checkout, and payment result pages
src/app/api/payment/request/     Server-side sandbox payment request
src/app/api/payment/callback/    Provider callback and payment verification
src/lib/products.ts              Sample product catalogue and price formatting
public/                          Static project assets
```

## Scope and next steps

The app is a checkout-flow demo with a sample catalogue. It has no production database, account system, inventory service, or live fulfilment. A production shop would need persistent order storage, idempotent payment handling, inventory checks, and operational monitoring before accepting real orders.
