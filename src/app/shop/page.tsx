import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { CartLink, AddToCartButton } from "@/components/cart-controls";
import { getProductsCollection } from "@/lib/products/database";
import { formatPrice, toCatalogProduct, type CatalogProduct } from "@/lib/products/catalog";

export default function ShopPage() {
  return <Suspense fallback={<main className="min-h-screen bg-[#f5f6f8] px-5 py-10 text-slate-600">Loading catalog…</main>}>
    <ShopContent />
  </Suspense>;
}

async function ShopContent() {
  await connection();
  let products: CatalogProduct[] = [];
  let unavailable = "";
  try {
    products = (await (await getProductsCollection()).find({}).sort({ createdAt: -1 }).toArray()).map(toCatalogProduct);
  } catch (error) {
    unavailable = error instanceof Error && error.message.startsWith("MongoDB is not configured")
      ? "Add your MongoDB connection string to MONGODB_URI in .env.local, then restart the development server."
      : "The catalog is unavailable. Check the MongoDB setup.";
  }
  return <main className="min-h-screen bg-[#f5f6f8] text-slate-950">
    <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"><Link href="/" className="text-3xl font-semibold tracking-[-.06em]">morrow<span className="text-amber-500">.</span></Link><div className="flex items-center gap-5"><Link href="/account" className="text-sm font-medium">Account</Link><CartLink /></div></div></header>
    <section className="mx-auto max-w-6xl px-5 py-10"><p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Morrow catalog</p><h1 className="mt-2 text-4xl font-semibold tracking-tight">Shop products</h1><p className="mt-2 text-slate-600">Explore the latest products in the store.</p>
      {unavailable ? <p className="mt-8 rounded-xl bg-white p-5">{unavailable}</p> : products.length === 0 ? <p className="mt-8 rounded-xl bg-white p-5">No products yet. Add one in the <Link className="underline" href="/admin/products">admin catalog</Link>.</p> :
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{products.map((product) => <article key={product.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          {product.imageUrl && <img src={product.imageUrl} alt={product.name} className="aspect-square w-full bg-slate-100 object-cover" />}
          <div className="p-4"><p className="text-xs uppercase tracking-wide text-slate-500">{product.category}</p><h2 className="mt-1 font-semibold">{product.name}</h2><p className="mt-2 text-sm text-slate-600">{product.description}</p><p className="mt-3 text-lg font-bold">{formatPrice(product.priceCents)}</p>
            {product.available ? <AddToCartButton id={product.id} /> : <p className="mt-3 text-sm text-amber-800">Awaiting Stripe sync</p>}
          </div>
        </article>)}</div>}
    </section>
  </main>;
}
