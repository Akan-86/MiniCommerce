import Link from "next/link";
import { CartContents } from "@/components/cart-contents";
import { CartLink } from "@/components/cart-controls";

export default function CartPage() {
  return <main className="min-h-screen bg-[#f5f6f8] text-slate-950">
    <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4"><Link href="/" className="text-3xl font-semibold tracking-[-.06em]">morrow<span className="text-amber-500">.</span></Link><CartLink /></div></header>
    <section className="mx-auto max-w-4xl px-5 py-10"><div className="flex flex-wrap justify-between gap-3"><Link href="/shop" className="text-sm text-slate-600 hover:underline">← Continue shopping</Link><Link href="/checkout/test-guide" className="text-sm text-slate-600 hover:underline">Stripe test guide</Link></div><h1 className="mt-4 text-4xl font-semibold tracking-tight">Your cart</h1><CartContents /></section>
  </main>;
}
