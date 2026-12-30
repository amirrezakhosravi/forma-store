"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { formatPrice, products } from "@/lib/products";

type Line = { id: string; quantity: number };
export default function Checkout() {
  const [cart, setCart] = useState<Line[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { try { setCart(JSON.parse(localStorage.getItem("forma-cart") || "[]") as Line[]); } catch { setCart([]); } }, []);
  const subtotal = cart.reduce((sum, line) => sum + (products.find((p) => p.id === line.id)?.price ?? 0) * line.quantity, 0);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/payment/request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ customer: Object.fromEntries(form), items: cart }) });
      const data = await response.json();
      if (!response.ok || !data.paymentUrl) throw new Error(data.error || "We couldn’t start the payment. Please try again.");
      window.location.assign(data.paymentUrl);
    } catch (e) { setError(e instanceof Error ? e.message : "Payment setup failed."); setBusy(false); }
  }
  return <main className="checkout-page"><header className="checkout-header"><Link className="wordmark" href="/">forma<span>®</span></Link><span>SECURE CHECKOUT <i>⌑</i></span></header><div className="checkout-layout"><section className="checkout-form-wrap"><Link className="back-link" href="/">← &nbsp; Back to shop</Link><p className="eyebrow">ALMOST YOURS</p><h1>Checkout</h1><div className="checkout-step"><span>01</span><b>Contact information</b><i/></div><form onSubmit={submit}><div className="form-grid"><label className="span-two">Email address<input required name="email" type="email" placeholder="you@example.com" autoComplete="email"/></label><label>First name<input required name="firstName" autoComplete="given-name"/></label><label>Last name<input required name="lastName" autoComplete="family-name"/></label><label className="span-two">Phone number<input required name="mobile" type="tel" autoComplete="tel" placeholder="+44 7700 900000"/></label></div><div className="checkout-step address-step"><span>02</span><b>Shipping address</b><i/></div><div className="form-grid"><label className="span-two">Street address<input required name="address" autoComplete="street-address"/></label><label>City<input required name="city" autoComplete="address-level2"/></label><label>Postal code<input required name="postalCode" autoComplete="postal-code"/></label><label className="span-two">Country<input required name="country" autoComplete="country-name" placeholder="United Kingdom"/></label></div><div className="payment-note"><span>↗</span><p><b>Pay securely with Yekpay</b><small>You’ll continue to the secure payment page. This demo uses the Yekpay sandbox.</small></p></div>{error && <p className="checkout-error" role="alert">{error}</p>}<button className="dark-button pay-button" disabled={busy || cart.length === 0}>{busy ? "Connecting to Yekpay…" : `Continue to payment · ${formatPrice(subtotal)}`} <span>→</span></button><p className="checkout-terms">By placing your order, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p></form></section><aside className="order-summary"><p className="eyebrow">YOUR ORDER</p><h2>Order summary</h2>{cart.length ? cart.map((line) => { const product = products.find((p) => p.id === line.id); if (!product) return null; return <div className="summary-line" key={line.id}><span className={`summary-swatch swatch-${product.color}`}><i className={`summary-object summary-${product.art}`}/><b>{line.quantity}</b></span><div><strong>{product.name}</strong><small>{product.category}</small></div><strong>{formatPrice(product.price * line.quantity)}</strong></div>; }) : <p className="summary-empty">Your bag is empty. <Link href="/">Return to the shop</Link></p>}<div className="summary-totals"><p><span>Subtotal</span><b>{formatPrice(subtotal)}</b></p><p><span>Shipping</span><b>{subtotal >= 150 ? "Complimentary" : "Calculated at checkout"}</b></p><p className="summary-total"><span>Total</span><b>{formatPrice(subtotal)}</b></p><small>Prices shown in EUR. Final amount is confirmed by the payment provider.</small></div></aside></div><footer className="checkout-footer"><span>© 2025 Forma Studio</span><span>Secure checkout · Yekpay sandbox</span></footer></main>;
}
