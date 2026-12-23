import Link from "next/link";

export default function CheckoutCancel() {
  return <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5">
    <section className="w-full max-w-lg rounded-2xl bg-white p-8 text-center">
      <p className="text-sm font-semibold text-amber-700">Morrow Checkout</p>
      <h1 className="mt-3 text-3xl font-semibold">Checkout canceled</h1>
      <p className="mt-3 text-slate-600">Your items are still in your cart. You can return whenever you are ready.</p>
      <Link href="/cart" className="mt-6 inline-block rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white">Return to cart</Link>
    </section>
  </main>;
}
