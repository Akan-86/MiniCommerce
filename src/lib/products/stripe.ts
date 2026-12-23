import Stripe from "stripe";
import type { ProductRecord } from "@/lib/products/types";

export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("Stripe is not configured. Add STRIPE_SECRET_KEY to .env.local.");
  if (!key.startsWith("sk_test_")) throw new Error("This lesson requires a Stripe test key.");
  return new Stripe(key);
}

type StripeProductDetails = Pick<ProductRecord, "name" | "description" | "priceCents">;

export async function createStripeProduct(details: StripeProductDetails, productId: string) {
  const stripe = getStripe();
  const product = await stripe.products.create({
    name: details.name,
    description: details.description,
    metadata: { mongoProductId: productId },
  });
  try {
    const price = await stripe.prices.create({
      product: product.id,
      currency: "usd",
      unit_amount: details.priceCents,
    });
    await stripe.products.update(product.id, { default_price: price.id });
    return { stripeProductId: product.id, stripePriceId: price.id };
  } catch (error) {
    await stripe.products.update(product.id, { active: false }).catch(() => undefined);
    throw error;
  }
}

export async function updateStripeProduct(current: ProductRecord, details: StripeProductDetails) {
  if (!current.stripeProductId || !current.stripePriceId) {
    return createStripeProduct(details, current._id.toHexString());
  }
  const stripe = getStripe();
  await stripe.products.update(current.stripeProductId, {
    name: details.name,
    description: details.description,
    active: true,
  });
  if (current.priceCents === details.priceCents) {
    return { stripeProductId: current.stripeProductId, stripePriceId: current.stripePriceId };
  }
  // Stripe prices have a fixed amount. Create a replacement when the amount changes.
  const price = await stripe.prices.create({
    product: current.stripeProductId,
    currency: "usd",
    unit_amount: details.priceCents,
  });
  await stripe.products.update(current.stripeProductId, { default_price: price.id });
  await stripe.prices.update(current.stripePriceId, { active: false });
  return { stripeProductId: current.stripeProductId, stripePriceId: price.id };
}

export async function archiveStripeProduct(product: Pick<ProductRecord, "stripeProductId" | "stripePriceId">) {
  if (!product.stripeProductId && !product.stripePriceId) return;
  const stripe = getStripe();
  if (product.stripePriceId) await stripe.prices.update(product.stripePriceId, { active: false });
  if (product.stripeProductId) await stripe.products.update(product.stripeProductId, { active: false });
}
