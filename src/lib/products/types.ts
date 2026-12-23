import type { ObjectId } from "mongodb";

export const productCategories = ["Electronics", "Audio", "Accessories", "Home & living"] as const;
export type ProductCategory = (typeof productCategories)[number];

export type ProductRecord = {
  _id: ObjectId;
  name: string;
  description: string;
  sku: string;
  category: ProductCategory;
  priceCents: number;
  stripeProductId?: string;
  stripePriceId?: string;
  imageUrls: string[];
  createdAt: Date;
  updatedAt: Date;
};

export type ProductView = Omit<ProductRecord, "_id" | "createdAt" | "updatedAt"> & {
  id: string;
  createdAt: string;
  updatedAt: string;
};

export function toProductView(product: ProductRecord): ProductView {
  const { _id, createdAt, updatedAt, ...fields } = product;
  return {
    ...fields,
    id: _id.toHexString(),
    createdAt: createdAt.toISOString(),
    updatedAt: updatedAt.toISOString(),
  };
}
