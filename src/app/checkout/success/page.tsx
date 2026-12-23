import Link from "next/link";
import { Suspense } from "react";
import { getStripe } from "@/lib/products/stripe";
import { ClearCart } from "@/components/clear-cart";

type Props = { searchParams: Promise<{ session_id?: string | string[] }> };

export default function CheckoutSuccess(props: Props) {
  return <Suspense fallback={<main className="p-8">Checking payment status…</main>}>
    <PaymentResult {...props} />
  </Suspense>;
}

async function PaymentResult({ searchParams }: Props) {
  const { session_id } = await searchParams;
  let paid = false;
  if (typeof session_id === "string") {
    try {
      const session = await getStripe().checkout.sessions.retrieve(session_id);
      paid = session.payment_status === "paid";
    } catch {
      paid = false;
    }
  }
  return <main className="flex min-h-screen items-center justify-center bg-slate-100 px-5">
    <section className="w-full max-w-lg rounded-2xl bg-white p-8 text-center">
      {paid && <ClearCart />}
      <p className="text-sm font-semibold text-amber-700">Morrow Checkout</p>
      <h1 className="mt-3 text-3xl font-semibold">{paid ? "Payment completed" : "Payment status unavailable"}</h1>
      <p className="mt-3 text-slate-600">{paid ? "Thank you for your order." : "Please check your payment status before trying again."}</p>
      <Link href="/shop" className="mt-6 inline-block rounded-lg bg-slate-950 px-5 py-3 font-semibold text-white">Continue shopping</Link>
    </section>
  </main>;
}
