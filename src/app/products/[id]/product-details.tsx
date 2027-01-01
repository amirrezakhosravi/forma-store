"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice, products, type Product } from "@/lib/products";

type CartLine = { id: string; quantity: number };

export default function ProductDetails({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [added, setAdded] = useState(false);
  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 2);
  const suggestions = related.length ? related : products.filter((item) => item.id !== product.id).slice(0, 2);

  useEffect(() => {
    try {
      const cart = JSON.parse(localStorage.getItem("forma-cart") || "[]") as CartLine[];
      setCartCount(cart.reduce((sum, line) => sum + line.quantity, 0));
    } catch { setCartCount(0); }
  }, []);

  function addToBag() {
    let cart: CartLine[] = [];
    try { cart = JSON.parse(localStorage.getItem("forma-cart") || "[]") as CartLine[]; } catch { cart = []; }
    const next = cart.some((line) => line.id === product.id)
      ? cart.map((line) => line.id === product.id ? { ...line, quantity: line.quantity + quantity } : line)
      : [...cart, { id: product.id, quantity }];
    localStorage.setItem("forma-cart", JSON.stringify(next));
    setCartCount(next.reduce((sum, line) => sum + line.quantity, 0));
    setAdded(true);
  }

  return <main className="product-detail-page">
    <div className="stitch-announcement">Complimentary EU shipping on orders over €120</div>
    <header className="stitch-header">
      <Link className="stitch-wordmark" href="/">forma</Link>
      <nav aria-label="Primary navigation"><Link href="/#collection">Shop</Link><Link href="/#collection">Lighting</Link><Link href="/#collection">Audio</Link><Link href="/#collection">Desk</Link><Link href="/#collection">Objects</Link></nav>
      <div className="stitch-header-actions"><Link className="detail-bag-link" href="/checkout" aria-label={`Shopping bag, ${cartCount} items`}><svg className="detail-bag-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>{cartCount > 0 && <span>{cartCount}</span>}</Link></div>
    </header>

    <div className="product-detail-wrap">
      <nav className="product-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/#collection">{product.category}</Link><span>/</span><span>{product.name}</span></nav>
      <section className="product-detail-main">
        <div className="product-gallery">
          <div className="product-gallery-main"><Image src={product.image} alt={product.name} fill priority sizes="(max-width: 800px) 100vw, 55vw"/></div>
          <div className="product-gallery-thumbs"><div className="product-gallery-thumb is-selected"><Image src={product.image} alt={`${product.name}, product view`} fill sizes="120px"/></div><div className="product-gallery-thumb"><Image src="/images/hero-still-life.jpg" alt={`${product.name} styled with the Forma collection`} fill sizes="120px"/></div></div>
        </div>
        <div className="product-detail-copy">
          <p className="product-detail-category">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-price">{formatPrice(product.price)}</p>
          <p className="product-detail-description">{product.description}</p>
          <div className="product-finish"><span>Finish</span><b>{product.color[0].toUpperCase() + product.color.slice(1)}</b></div>
          <div className="product-buy-row"><div className="product-quantity"><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>−</button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}>+</button></div><button className="product-detail-add" type="button" onClick={addToBag}>{added ? "Added to bag ✓" : "Add to bag"}</button></div>
          {added && <Link className="product-added-link" href="/checkout">Continue to checkout →</Link>}
          <p className="product-shipping-note"><span>✓</span> Complimentary EU shipping on orders over €120</p>
          <div className="product-detail-accordions"><details open><summary>Details</summary><p>{product.description}</p></details><details><summary>Materials &amp; care</summary><p>Thoughtfully selected materials. Wipe clean with a soft, dry cloth and keep away from prolonged moisture.</p></details><details><summary>Shipping &amp; returns</summary><p>Complimentary EU delivery over €120. Returns accepted within 30 days in original condition.</p></details></div>
        </div>
      </section>

      <section className="product-related"><h2>You may also like</h2><div className="product-related-grid">{suggestions.map((item) => <Link className="product-related-card" key={item.id} href={`/products/${item.id}`}><span><Image src={item.image} alt={item.name} fill sizes="(max-width: 700px) 42vw, 280px"/></span><small>{item.category}</small><b>{item.name}</b><em>{formatPrice(item.price)}</em></Link>)}</div></section>
    </div>
    <footer className="product-detail-footer"><Link className="stitch-wordmark" href="/">forma</Link><span>© 2025 Forma Store. All rights reserved.</span></footer>
  </main>;
}
