"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { formatPrice, products, type Product } from "@/lib/products";

type CartLine = { id: string; quantity: number };

function ProductArt({ product }: { product: Product }) {
  return <div className={`product-art art-${product.color}`} aria-label={`${product.name} product illustration`} role="img"><span className={`object object-${product.art}`}><i/><b/></span><span className="art-shadow"/></div>;
}

export default function Home() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [category, setCategory] = useState("All objects");
  const [bagOpen, setBagOpen] = useState(false);
  const [addedId, setAddedId] = useState("");
  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem("forma-cart") || "[]") as CartLine[]); } catch { setCart([]); }
  }, []);
  useEffect(() => { localStorage.setItem("forma-cart", JSON.stringify(cart)); }, [cart]);
  const filtered = useMemo(() => category === "All objects" ? products : products.filter((p) => p.category === category), [category]);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const total = cart.reduce((sum, line) => sum + (products.find((p) => p.id === line.id)?.price || 0) * line.quantity, 0);
  function add(product: Product) {
    setCart((items) => items.some((line) => line.id === product.id) ? items.map((line) => line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line) : [...items, { id: product.id, quantity: 1 }]);
    setAddedId(product.id); setBagOpen(true); window.setTimeout(() => setAddedId(""), 900);
  }
  function change(id: string, amount: number) { setCart((items) => items.map((line) => line.id === id ? { ...line, quantity: line.quantity + amount } : line).filter((line) => line.quantity > 0)); }

  return <main>
    <div className="announcement">A little more considered. Complimentary delivery over €150. <span>Discover our approach ↗</span></div>
    <header className="site-header"><Link className="wordmark" href="/" aria-label="Forma home">forma<span>®</span></Link><nav><a href="#shop">Shop</a><a href="#story">Our story</a><a href="#journal">Journal</a></nav><div className="header-actions"><button className="search-action" aria-label="Search">⌕ <span>Search</span></button><button className="bag-action" onClick={() => setBagOpen(true)}>Bag <span>{count.toString().padStart(2, "0")}</span></button></div></header>
    <section className="hero"><div className="hero-copy"><p className="eyebrow">OBJECTS FOR EVERYDAY RITUALS</p><h1>Make room<br/>for better <em>things.</em></h1><p className="hero-desc">Thoughtful objects for work, rest, and everything in between. Made to be used. Chosen to stay.</p><a className="dark-button" href="#shop">Explore the collection <span>↗</span></a><div className="hero-note"><span className="note-rule"/> Small details. Long stories.</div></div><div className="hero-visual"><div className="hero-art art-sand"><span className="hero-lamp"><i/><b/></span><span className="hero-vase"><i/></span><span className="hero-book book-one"/><span className="hero-book book-two"/><span className="hero-disc"/></div><div className="hero-caption"><span>01 / 03</span><span>Objects with intention</span><span>← &nbsp; →</span></div><div className="hero-side-label">THE FORM STUDY — NO. 01</div></div></section>
    <section className="values-strip"><div><span>✳</span> Made for daily use</div><div><span>↗</span> Thoughtfully sourced</div><div><span>○</span> Designed to last</div><div><span>✦</span> Ships worldwide</div></section>
    <section className="shop-section" id="shop"><div className="section-top"><div><p className="eyebrow">THE OBJECT LIBRARY</p><h2>Less, but <em>better.</em></h2></div><a className="text-link" href="#shop">View all objects <span>↗</span></a></div><div className="shop-controls"><div className="category-tabs">{["All objects", "Desk", "Lighting", "Audio", "Objects"].map((item) => <button key={item} className={category === item ? "is-active" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div><span className="result-count">Showing {filtered.length} considered objects</span></div><div className="product-grid">{filtered.map((product, index) => <article className="product-card" key={product.id}><div className="product-image"><ProductArt product={product}/><span className="product-index">0{index + 1}</span><button className="quick-add" aria-label={`Add ${product.name} to bag`} onClick={() => add(product)}>{addedId === product.id ? "Added ✓" : "+ Add to bag"}</button></div><div className="product-meta"><div><h3>{product.name}</h3><p>{product.category} · Designed for daily use</p></div><b>{formatPrice(product.price)}</b></div></article>)}</div></section>
    <section className="story-section" id="story"><div className="story-image"><div className="story-sun"/><div className="story-chair"><i/><b/></div><span>FORM / FUNCTION / FEELING</span></div><div className="story-copy"><p className="eyebrow">A NOTE ON FORM</p><h2>Good design<br/>makes the everyday<br/><em>feel different.</em></h2><p>We believe the things we reach for every day deserve a little more thought. Forma is a small collection of useful, enduring pieces—selected for how they work, and how they make a space feel.</p><a className="text-link" href="#journal">A little about us <span>↗</span></a><span className="story-mark">f.</span></div></section>
    <section className="newsletter" id="journal"><div><p className="eyebrow">A GOOD THING, OCCASIONALLY</p><h2>Notes from the <em>studio.</em></h2><p>New objects, useful ideas, and the stories behind them.</p></div><form onSubmit={(e) => { e.preventDefault(); alert("Thanks for joining the Forma notes."); }}><label htmlFor="email">Your email address</label><div><input id="email" type="email" placeholder="you@example.com" required/><button aria-label="Subscribe">↗</button></div><small>By subscribing, you agree to our Privacy Policy.</small></form></section>
    <footer className="site-footer"><Link className="wordmark" href="/">forma<span>®</span></Link><p>Useful things. Thoughtfully found.</p><div><a href="#shop">Shop</a><a href="#story">About</a><a href="mailto:hello@forma.store">Contact</a><a href="#shipping">Shipping & returns</a></div><small>© 2025 Forma Studio. Demo store for portfolio purposes.</small></footer>
    {bagOpen && <div className="drawer-scrim" onMouseDown={() => setBagOpen(false)}><aside className="bag-drawer" onMouseDown={(e) => e.stopPropagation()} aria-label="Shopping bag"><div className="drawer-head"><div><p className="eyebrow">YOUR SELECTION</p><h2>Shopping bag <span>({count})</span></h2></div><button className="drawer-close" onClick={() => setBagOpen(false)} aria-label="Close bag">×</button></div>{cart.length ? <><div className="bag-items">{cart.map((line) => { const product = products.find((p) => p.id === line.id)!; return <div className="bag-line" key={line.id}><ProductArt product={product}/><div className="bag-line-copy"><b>{product.name}</b><span>{formatPrice(product.price)}</span><div className="quantity-control"><button onClick={() => change(line.id, -1)} aria-label="Decrease quantity">−</button><span>{line.quantity}</span><button onClick={() => change(line.id, 1)} aria-label="Increase quantity">+</button></div></div><button className="remove-line" onClick={() => change(line.id, -line.quantity)} aria-label={`Remove ${product.name}`}>×</button></div>; })}</div><div className="drawer-foot"><p><span>Subtotal</span><b>{formatPrice(total)}</b></p><small>Shipping and taxes calculated at checkout.</small><Link className="dark-button checkout-link" href="/checkout">Continue to checkout <span>→</span></Link><button className="continue-shopping" onClick={() => setBagOpen(false)}>Continue shopping</button></div></> : <div className="empty-bag"><span>✳</span><h3>Your bag is taking a breath.</h3><p>There’s nothing here just yet. Find a piece that feels like you.</p><button className="dark-button" onClick={() => setBagOpen(false)}>Explore objects <span>↗</span></button></div>}</aside></div>}
  </main>;
}
