import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductForm } from "@/components/admin/product-form";

export default function NewProductPage() {
  return <div className="mx-auto max-w-3xl"><Link href="/admin/products" className="mb-5 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Back to products</Link><p className="text-sm font-medium text-primary">Catalog</p><h1 className="mt-1 text-3xl font-semibold">Add a product</h1><p className="mt-2 text-muted-foreground">Add its details and upload up to four product images.</p><div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"><ProductForm /></div></div>;
}
