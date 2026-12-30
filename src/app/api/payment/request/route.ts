import { NextResponse } from "next/server";
import { randomInt } from "node:crypto";
import { products } from "@/lib/products";

const YEKPAY_REQUEST = "https://api.ypsapi.com/api/sandbox/request";
const YEKPAY_START = "https://api.ypsapi.com/api/sandbox/payment/";

type RequestItem = { id?: unknown; quantity?: unknown };
type RequestBody = {
  items?: RequestItem[];
  customer?: Record<string, unknown>;
};

export async function POST(request: Request) {
  const merchantId = process.env.YEKPAY_MERCHANT_ID;
  const callback = process.env.YEKPAY_CALLBACK_URL;
  if (!merchantId || !callback) {
    return NextResponse.json({ error: "Yekpay sandbox isn’t configured yet. Add the merchant ID and callback URL to .env.local." }, { status: 503 });
  }
  try {
    const body = await request.json() as RequestBody;
    if (!Array.isArray(body.items) || body.items.length === 0 || !body.customer) {
      return NextResponse.json({ error: "Your bag or checkout details are incomplete." }, { status: 400 });
    }
    const cart = body.items.map((line) => {
      const product = products.find((item) => item.id === line.id);
      const quantity = Number(line.quantity);
      if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) throw new Error("Invalid item in bag.");
      return { product, quantity };
    });
    const total = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
    const customer = body.customer;
    const required = ["email", "firstName", "lastName", "mobile", "address", "city", "postalCode", "country"];
    if (required.some((field) => typeof customer[field] !== "string" || !(customer[field] as string).trim())) {
      return NextResponse.json({ error: "Please complete all required checkout fields." }, { status: 400 });
    }

    const fields = new URLSearchParams({
      merchantId,
      fromCurrencyCode: "978",
      toCurrencyCode: "978",
      email: String(customer.email).trim(),
      mobile: String(customer.mobile).trim(),
      firstName: String(customer.firstName).trim(),
      lastName: String(customer.lastName).trim(),
      address: String(customer.address).trim(),
      postalCode: String(customer.postalCode).trim(),
      country: String(customer.country).trim(),
      city: String(customer.city).trim(),
      amount: total.toFixed(2),
      // Yekpay examples use short numeric order numbers. A random 10-digit
      // value avoids the gateway truncating a longer ID and seeing duplicates.
      orderNumber: String(randomInt(1_000_000_000, 10_000_000_000)),
      callback,
      description: cart.map(({ product, quantity }) => `${quantity}x ${product.name}`).join(", ").slice(0, 250),
    });
    const upstream = await fetch(YEKPAY_REQUEST, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: fields, cache: "no-store" });
    const result = await upstream.json() as { Code?: string | number; Authority?: string; Description?: string };
    if (!upstream.ok || Number(result.Code) !== 100 || !result.Authority) {
      return NextResponse.json({ error: result.Description || "Yekpay could not create a sandbox payment." }, { status: 502 });
    }
    return NextResponse.json({ paymentUrl: `${YEKPAY_START}${encodeURIComponent(result.Authority)}` });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Payment request failed." }, { status: 400 });
  }
}
