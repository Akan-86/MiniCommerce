import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductForm } from "@/components/admin/product-form";
import { getProductsCollection } from "@/lib/products/database";
import { toProductView, type ProductRecord } from "@/lib/products/types";

export default async function EditProductPage({ params }: PageProps<"/admin/products/[id]/edit">) {
  const { id } = await params;
  if (!process.env.MONGODB_URI) return <ProductSetupMessage />;
  let product: ProductRecord | null;
  try {
    const { ObjectId } = await import("mongodb");
    if (!ObjectId.isValid(id)) notFound();
    product = await (await getProductsCollection()).findOne({ _id: new ObjectId(id) });
  } catch {
    return <ProductSetupMessage />;
  }
  if (!product) notFound();
  return <div className="mx-auto max-w-3xl"><Link href="/admin/products" className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Back to products</Link><p className="text-sm font-medium text-primary">Catalog</p><h1 className="mt-1 text-3xl font-semibold">Edit product</h1><p className="mt-2 text-muted-foreground">Product ID and SKU are fixed. Update the rest of the details and images.</p><div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"><ProductForm product={toProductView(product)} /></div></div>;
}

function ProductSetupMessage() {
  return <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950"><p className="font-semibold">MongoDB connection needed</p><p className="mt-1">Add and configure MONGODB_URI in .env.local before editing products.</p><Link className="mt-3 inline-block underline" href="/admin/products">Return to products</Link></div>;
}
