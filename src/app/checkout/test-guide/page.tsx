import Link from "next/link";

export default function CheckoutTestGuide() {
  return <main className="min-h-screen bg-slate-100 px-5 py-10 text-slate-950">
    <section className="mx-auto max-w-2xl rounded-2xl bg-white p-6 sm:p-9">
      <p className="text-sm font-semibold text-amber-700">Morrow Checkout</p>
      <h1 className="mt-2 text-3xl font-semibold">Stripe test guide</h1>
      <p className="mt-3 text-slate-600">Use Stripe test mode to simulate payments without moving money.</p>
      <ol className="mt-6 list-decimal space-y-3 pl-5">
        <li>Connect the project to MongoDB and Stripe test mode as described in the Lesson 39 setup guide.</li>
        <li>In the admin catalog, create a product or sync existing products to Stripe.</li>
        <li>Open the shop, add one or more products, then select Checkout with Stripe in the cart.</li>
        <li>Try the success and decline scenarios below on Stripe Checkout.</li>
      </ol>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 p-4"><h2 className="font-semibold">Successful payment</h2><p className="mt-2 font-mono text-sm">4242 4242 4242 4242</p><p className="mt-2 text-sm text-slate-600">Expect the payment completed page and an empty cart.</p></div>
        <div className="rounded-xl border border-slate-200 p-4"><h2 className="font-semibold">Declined payment</h2><p className="mt-2 font-mono text-sm">4000 0000 0000 0002</p><p className="mt-2 text-sm text-slate-600">Expect Stripe to display a decline message.</p></div>
      </div>
      <p className="mt-4 text-sm text-slate-600">Use a future expiry date and any three digit CVC. Canceling Checkout should return you to the cart with the items retained.</p>
      <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold"><Link href="/shop" className="rounded-lg bg-slate-950 px-4 py-3 text-white">Open shop</Link><Link href="/cart" className="rounded-lg border border-slate-300 px-4 py-3">Open cart</Link></div>
    </section>
  </main>;
}
