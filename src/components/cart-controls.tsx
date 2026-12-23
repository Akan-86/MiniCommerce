"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { addCartItem, useCart } from "@/lib/cart";

export function CartLink() {
  const count = useCart().reduce((sum, item) => sum + item.quantity, 0);
  return <Link href="/cart" className="relative rounded-md p-2 text-slate-900 hover:bg-slate-100" aria-label={`Shopping cart, ${count} items`}><ShoppingCart className="size-6" /><span className="absolute right-0.5 top-0.5 flex size-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold">{count}</span></Link>;
}

export function AddToCartButton({ id }: { id: string }) {
  return <button type="button" onClick={() => addCartItem(id)} className="mt-3 flex h-10 w-full items-center justify-center rounded-lg bg-amber-400 text-sm font-semibold text-slate-950 hover:bg-amber-300"><ShoppingCart className="mr-2 size-4" /> Add to cart</button>;
}
