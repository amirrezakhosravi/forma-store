"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { formatPrice, products, type Product } from "@/lib/products";

type CartLine = { id: string; quantity: number };
const categories = ["All", "Lighting", "Audio", "Desk", "Objects"];

function ProductImage({ product, className = "" }: { product: Product; className?: string }) {
  return <Image className={className} src={product.image} alt={product.name} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 400px" />;
}

function SearchIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="6.6"/><path d="m16 16 4.2 4.2"/></svg>;
}

function BagIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>;
}

export default function Home() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [category, setCategory] = useState("All");
  const [bagOpen, setBagOpen] = useState(false);
  const [addedId, setAddedId] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    try { setCart(JSON.parse(localStorage.getItem("forma-cart") || "[]") as CartLine[]); } catch { setCart([]); }
  }, []);

  useEffect(() => {
    localStorage.setItem("forma-cart", JSON.stringify(cart));
  }, [cart]);

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "All" || product.category === category;
    const matchesQuery = `${product.name} ${product.category}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  }), [category, query]);

  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const total = cart.reduce((sum, line) => sum + (products.find((product) => product.id === line.id)?.price || 0) * line.quantity, 0);

  function add(product: Product) {
    setCart((items) => items.some((line) => line.id === product.id)
      ? items.map((line) => line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
      : [...items, { id: product.id, quantity: 1 }]);
    setAddedId(product.id);
    setBagOpen(true);
    window.setTimeout(() => setAddedId(""), 900);
  }

  function change(id: string, amount: number) {
    setCart((items) => items.map((line) => line.id === id ? { ...line, quantity: line.quantity + amount } : line).filter((line) => line.quantity > 0));
  }

  return <main className="stitch-home">
    <div className="stitch-announcement">Complimentary EU shipping on orders over €120</div>

    <header className="stitch-header">
      <Link className="stitch-wordmark" href="/">forma</Link>
      <nav aria-label="Primary navigation">
        <a className={category === "All" ? "is-current" : ""} href="#collection" onClick={() => setCategory("All")}>Shop</a>
        {categories.slice(1).map((item) => <a className={category === item ? "is-current" : ""} href="#collection" key={item} onClick={() => setCategory(item)}>{item}</a>)}
      </nav>
      <div className="stitch-header-actions">
        <button type="button" aria-label="Search products" onClick={() => { setSearchOpen((open) => !open); setQuery(""); }}><SearchIcon/></button>
        <button className="stitch-bag-button" type="button" aria-label={`Shopping bag, ${count} items`} onClick={() => setBagOpen(true)}><BagIcon/>{count > 0 && <span>{count}</span>}</button>
      </div>
    </header>

    <section className="stitch-hero">
      <div className="stitch-hero-copy">
        <p className="stitch-kicker">Autumn / Winter Edition</p>
        <h1>Objects for a more considered everyday.</h1>
        <p className="stitch-hero-description">Tactile tools and quiet forms designed for focused work and calm living.</p>
        <a className="stitch-primary-button" href="#collection">Explore the collection</a>
      </div>
      <div className="stitch-hero-image">
        <Image src="/images/hero-still-life.jpg" alt="Editorial still life featuring the Forma lamp, headphones, speaker, keyboard, vase and clock" fill priority sizes="(max-width: 900px) 100vw, 58vw" />
      </div>
    </section>

    <section className="stitch-trust">
      <h2>Thoughtfully made. Made to stay.</h2>
      <p>Small-batch production <span>·</span> 2-year warranty <span>·</span> Carbon-neutral EU delivery</p>
    </section>

    <section className="stitch-collection" id="collection">
      <div className="stitch-collection-heading">
        <h2>Shop the collection</h2>
        <div className="stitch-filters" role="group" aria-label="Filter collection by category">
          {categories.map((item) => <button type="button" key={item} className={category === item ? "is-active" : ""} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
      </div>
      {searchOpen && <label className="stitch-search"><span>Search the collection</span><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “desk” or “lamp”"/><button type="button" onClick={() => { setSearchOpen(false); setQuery(""); }}>Close</button></label>}
      <div className="stitch-product-grid">
        {filtered.map((product) => <article className="stitch-product-card" key={product.id}>
          <Link className="stitch-product-image" href={`/products/${product.id}`}><ProductImage product={product}/></Link>
          <p className="stitch-product-category">{product.category}</p>
          <div className="stitch-product-title-row"><h3><Link href={`/products/${product.id}`}>{product.name}</Link></h3><span>{formatPrice(product.price)}</span></div>
          <button type="button" className="stitch-add-button" onClick={() => add(product)}>{addedId === product.id ? "Added to bag ✓" : "Add to bag"}</button>
        </article>)}
      </div>
      {filtered.length === 0 && <p className="stitch-empty-results">No objects match that search.</p>}
    </section>

    <footer className="stitch-footer">
      <div className="stitch-footer-newsletter">
        <Link className="stitch-wordmark" href="/">forma</Link>
        <p>Notes on quiet objects, studio releases, and seasonal editions.</p>
        <form onSubmit={(event) => { event.preventDefault(); setSubscribed(true); }}>
          <label className="visually-hidden" htmlFor="stitch-email">Email address</label>
          <input id="stitch-email" type="email" required placeholder="Email address"/>
          <button type="submit">{subscribed ? "Thank you" : "Subscribe"}</button>
        </form>
        {subscribed && <p className="stitch-subscribed">Thank you for subscribing.</p>}
      </div>
      <div className="stitch-footer-links"><nav aria-label="Footer navigation"><a href="#shipping">Shipping</a><a href="#returns">Returns</a><a href="mailto:hello@forma.store">Contact</a><a href="#journal">Journal</a><a href="#terms">Terms</a><a href="#privacy">Privacy</a></nav><p>© 2025 Forma Store. All rights reserved.</p></div>
    </footer>

    {bagOpen && <div className="stitch-drawer-scrim" onMouseDown={() => setBagOpen(false)}>
      <aside className="stitch-bag-drawer" onMouseDown={(event) => event.stopPropagation()} aria-label="Shopping bag">
        <div className="stitch-drawer-heading"><div><p className="stitch-kicker">Your selection</p><h2>Shopping bag <span>({count})</span></h2></div><button type="button" aria-label="Close bag" onClick={() => setBagOpen(false)}>×</button></div>
        {cart.length ? <><div className="stitch-bag-lines">{cart.map((line) => {
          const product = products.find((item) => item.id === line.id)!;
          return <div className="stitch-bag-line" key={line.id}><div className="stitch-bag-thumb"><ProductImage product={product}/></div><div className="stitch-bag-line-copy"><b>{product.name}</b><span>{formatPrice(product.price)}</span><div className="stitch-quantity"><button type="button" aria-label="Decrease quantity" onClick={() => change(line.id, -1)}>−</button><span>{line.quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => change(line.id, 1)}>+</button></div></div><button className="stitch-remove" type="button" aria-label={`Remove ${product.name}`} onClick={() => change(line.id, -line.quantity)}>×</button></div>;
        })}</div><div className="stitch-drawer-total"><p><span>Subtotal</span><b>{formatPrice(total)}</b></p><small>Shipping and taxes calculated at checkout.</small><Link href="/checkout" className="stitch-primary-button">Continue to checkout</Link></div></> : <div className="stitch-empty-bag"><p>Your bag is empty.</p><button type="button" className="stitch-primary-button" onClick={() => setBagOpen(false)}>Explore the collection</button></div>}
      </aside>
    </div>}
  </main>;
}
