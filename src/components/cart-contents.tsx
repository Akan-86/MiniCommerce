"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { setCartQuantity, useCart } from "@/lib/cart";
import { formatPrice, type CatalogProduct } from "@/lib/products/catalog";

export function CartContents() {
  const items = useCart();
  const [products, setProducts] = useState<CatalogProduct[] | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let cancelled = false;
    fetch("/api/products").then(async (response) => {
      if (!response.ok) throw new Error("Could not load the catalog.");
      return response.json() as Promise<CatalogProduct[]>;
    }).then((data) => { if (!cancelled) setProducts(data); }).catch(() => { if (!cancelled) setError("Could not load the catalog. Please refresh."); });
    return () => { cancelled = true; };
  }, []);
  const lines = items.map((item) => ({ ...item, product: products?.find((product) => product.id === item.id) }));
  const total = lines.reduce((sum, line) => sum + (line.product?.priceCents ?? 0) * line.quantity, 0);
  const ready = Boolean(products && lines.length && lines.every((line) => line.product?.available));
  async function checkout() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items }) });
      const result = await response.json();
      if (!response.ok || !result.url) throw new Error(result.error ?? "Could not start checkout.");
      window.location.assign(result.url);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not start checkout.");
      setBusy(false);
    }
  }
  if (!items.length) return <div className="mt-8 rounded-xl bg-white p-8"><p>Your cart is empty.</p><Link href="/shop" className="mt-3 inline-block font-semibold underline">Browse products</Link></div>;
  return <div className="mt-8 space-y-5">
    {!products && !error && <p>Loading products…</p>}
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">{lines.map(({ id, quantity, product }) => <article key={id} className="flex items-center gap-4 border-b border-slate-100 p-4 last:border-0">
      {product?.imageUrl && <img src={product.imageUrl} alt="" className="size-20 rounded-lg object-cover" />}
      <div className="min-w-0 flex-1"><h2 className="font-semibold">{product?.name ?? (products ? "Unavailable product" : "Product")}</h2>{product && <p className="text-sm text-slate-600">{formatPrice(product.priceCents)}</p>}
        <div className="mt-2 flex items-center gap-3"><button aria-label="Decrease quantity" className="rounded border px-2" onClick={() => setCartQuantity(id, quantity - 1)}>−</button><span>{quantity}</span><button aria-label="Increase quantity" className="rounded border px-2" onClick={() => setCartQuantity(id, quantity + 1)}>+</button><button className="text-sm text-rose-700" onClick={() => setCartQuantity(id, 0)}>Remove</button></div>
      </div>
    </article>)}</div>
    <div className="rounded-xl bg-white p-5"><div className="flex justify-between text-lg font-semibold"><span>Total</span><span>{formatPrice(total)}</span></div><button disabled={!ready || busy} onClick={checkout} className="mt-4 h-11 w-full rounded-lg bg-slate-950 font-semibold text-white disabled:opacity-50">{busy ? "Opening Checkout…" : "Checkout with Stripe"}</button></div>
    {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
  </div>;
}
