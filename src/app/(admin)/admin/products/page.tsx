import Link from "next/link";
import { ArrowLeft, PackagePlus } from "lucide-react";
import { DeleteProductButton } from "@/components/admin/delete-product-button";
import { Button } from "@/components/ui/button";
import { getProductsCollection } from "@/lib/products/database";
import { toProductView, type ProductView } from "@/lib/products/types";
import { SyncStripeButton } from "@/components/admin/sync-stripe-button";

export default async function AdminProductsPage() {
  if (!process.env.MONGODB_URI) {
    return <SetupMessage message="Add MONGODB_URI to .env.local, then restart the development server to load products." />;
  }

  let products: ProductView[];
  try {
    products = (await (await getProductsCollection()).find({}).sort({ createdAt: -1 }).toArray()).map(toProductView);
  } catch {
    return <SetupMessage message="Could not connect to MongoDB. Check the connection string and network access in .env.local." />;
  }
  return <><div className="flex flex-wrap items-end justify-between gap-4"><div><Link href="/admin" className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Admin dashboard</Link><p className="text-sm font-medium text-primary">Catalog</p><h1 className="mt-1 text-3xl font-semibold">Products</h1><p className="mt-2 text-muted-foreground">{products.length} {products.length === 1 ? "product" : "products"} in your store</p></div><Button nativeButton={false} className="h-10 rounded-lg bg-slate-950 px-4 text-white hover:bg-slate-800" render={<Link href="/admin/products/new" />}><PackagePlus className="mr-2 size-4" /> Add product</Button></div>
      {products.some((product) => !product.stripeProductId || !product.stripePriceId) && <div className="mt-5"><SyncStripeButton /></div>}
      {products.length === 0 ? <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><PackagePlus className="mx-auto size-8 text-slate-400" /><h2 className="mt-3 text-lg font-semibold">Your catalog is empty</h2><p className="mt-1 text-sm text-slate-500">Add your first product to get started.</p><Button nativeButton={false} className="mt-5" render={<Link href="/admin/products/new" />}>Add a product</Button></div> : <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white">{products.map((product) => <article key={product.id} className="grid grid-cols-[72px_1fr_auto] items-center gap-4 border-b border-slate-100 p-4 last:border-0 sm:grid-cols-[88px_1fr_auto] sm:gap-5 sm:p-5"><img src={product.imageUrls[0]} alt={product.name} className="size-[72px] rounded-xl bg-slate-100 object-cover sm:size-[88px]" /><div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{product.category} · SKU {product.sku}</p><h2 className="mt-1 truncate font-semibold">{product.name}</h2><p className="mt-1 text-sm text-slate-600">${(product.priceCents / 100).toFixed(2)} <span className="ml-2 text-xs text-slate-400">{product.imageUrls.length} {product.imageUrls.length === 1 ? "image" : "images"}</span></p></div><div className="flex flex-col items-end gap-2"><Button nativeButton={false} variant="outline" className="h-9 rounded-lg" render={<Link href={`/admin/products/${product.id}/edit`} />}>Edit</Button><DeleteProductButton id={product.id} name={product.name} /></div></article>)}</div>}
    </>;
}

function SetupMessage({ message }: { message: string }) {
  return <><p className="text-sm font-medium text-primary">Catalog setup</p><h1 className="mt-2 text-3xl font-semibold">Products</h1><div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950"><p className="font-semibold">Database connection needed</p><p className="mt-1">{message}</p><p className="mt-3">See <Link className="underline" href="/admin">the admin dashboard</Link> and the setup guide in the project docs.</p></div></>;
}
