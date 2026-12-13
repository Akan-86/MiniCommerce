"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { productCategories, type ProductView } from "@/lib/products/types";

const fieldClass = "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-slate-500 focus:ring-2 focus:ring-amber-200";

export function ProductForm({ product }: { product?: ProductView }) {
  const router = useRouter();
  const [removedImages, setRemovedImages] = useState<string[]>([]);
  const [selectedFileNames, setSelectedFileNames] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const formData = new FormData(event.currentTarget);
    formData.set("removeImageUrls", JSON.stringify(removedImages));
    try {
      const response = await fetch(product ? `/api/admin/products/${product.id}` : "/api/admin/products", {
        method: product ? "PATCH" : "POST",
        body: formData,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not save the product.");
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  const visibleImages = (product?.imageUrls ?? []).filter((url) => !removedImages.includes(url));

  return (
    <form onSubmit={save} className="space-y-6" encType="multipart/form-data">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2"><Label htmlFor="name">Product name</Label><Input id="name" name="name" required minLength={3} maxLength={100} defaultValue={product?.name} placeholder="Everyday wireless headphones" className="h-11" /></div>
        <div className="space-y-2"><Label htmlFor="sku">SKU</Label><Input id="sku" name="sku" required minLength={3} maxLength={32} pattern="[A-Za-z0-9_-]+" defaultValue={product?.sku} readOnly={Boolean(product)} className="h-11 read-only:bg-slate-100 read-only:text-slate-500" /><p className="text-xs text-slate-500">SKU is fixed after the product is created.</p></div>
        <div className="space-y-2"><Label htmlFor="price">Price (USD)</Label><Input id="price" name="price" type="number" required min="0.01" max="100000" step="0.01" defaultValue={product ? (product.priceCents / 100).toFixed(2) : ""} placeholder="49.99" className="h-11" /></div>
        <div className="space-y-2 sm:col-span-2"><Label htmlFor="category">Category</Label><select id="category" name="category" required defaultValue={product?.category ?? "Electronics"} className={fieldClass}>{productCategories.map((category) => <option key={category} value={category}>{category}</option>)}</select></div>
        <div className="space-y-2 sm:col-span-2"><Label htmlFor="description">Description</Label><textarea id="description" name="description" required minLength={10} maxLength={2000} rows={5} defaultValue={product?.description} placeholder="Describe the product and what makes it useful." className={`${fieldClass} py-3`} /></div>
      </div>

      {product && product.imageUrls.length > 0 && <fieldset className="space-y-3"><legend className="text-sm font-medium">Current images</legend><p className="text-xs text-slate-500">Uncheck images you want to remove. Keep at least one image on the product.</p><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{product.imageUrls.map((url, index) => { const remove = removedImages.includes(url); return <label key={url} className={`relative cursor-pointer overflow-hidden rounded-xl border bg-white ${remove ? "border-rose-400 opacity-50" : "border-slate-200"}`}><img src={url} alt={`${product.name}, image ${index + 1}`} className="aspect-square w-full object-cover" /><span className="flex items-center gap-2 p-2 text-xs"><input type="checkbox" checked={!remove} onChange={() => setRemovedImages((current) => remove ? current.filter((item) => item !== url) : [...current, url])} /> Keep image</span></label>; })}</div><p className="sr-only">{visibleImages.length} current images will remain.</p></fieldset>}

      <div className="space-y-2"><Label htmlFor="images">{product ? "Add images" : "Product images"}</Label><Input id="images" name="images" type="file" accept="image/jpeg,image/png,image/webp" multiple required={!product} onChange={(event) => setSelectedFileNames(Array.from(event.target.files ?? []).map((file) => file.name))} className="h-auto min-h-11 py-2" /><p className="text-xs text-slate-500">JPG, PNG, or WebP. Up to 4 images and 4 MB combined per save.</p>{selectedFileNames.length > 0 && <ul className="space-y-1 text-xs text-slate-600">{selectedFileNames.map((name) => <li key={name}>{name}</li>)}</ul>}</div>

      <div className="flex flex-wrap items-center gap-3"><Button type="submit" disabled={busy} className="h-10 rounded-lg bg-slate-950 px-5 text-white hover:bg-slate-800">{busy ? "Saving product…" : product ? "Save changes" : "Create product"}</Button><Button type="button" variant="outline" className="h-10 rounded-lg" onClick={() => router.push("/admin/products")}>Cancel</Button></div>
      {message && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{message}</p>}
    </form>
  );
}
