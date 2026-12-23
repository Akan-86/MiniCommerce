import type { ProductRecord } from "@/lib/products/types";

export function toCatalogProduct(product: ProductRecord) {
  return {
    id: product._id.toHexString(),
    name: product.name,
    description: product.description,
    category: product.category,
    priceCents: product.priceCents,
    imageUrl: product.imageUrls[0] ?? "",
    available: Boolean(product.stripePriceId && product.stripeProductId),
  };
}

export type CatalogProduct = ReturnType<typeof toCatalogProduct>;

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}
