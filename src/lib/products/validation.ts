import { productCategories, type ProductCategory } from "@/lib/products/types";

export type ProductInput = {
  name: string;
  description: string;
  sku: string;
  category: ProductCategory;
  priceCents: number;
};

export function readProductInput(formData: FormData): { value?: ProductInput; error?: string } {
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const sku = String(formData.get("sku") ?? "").trim().toUpperCase();
  const category = String(formData.get("category") ?? "");
  const price = Number(formData.get("price"));

  if (name.length < 3 || name.length > 100) return { error: "Product name must be 3–100 characters." };
  if (description.length < 10 || description.length > 2000) return { error: "Description must be 10–2,000 characters." };
  if (!/^[A-Z0-9_-]{3,32}$/.test(sku)) return { error: "SKU must be 3–32 letters, numbers, dashes, or underscores." };
  if (!productCategories.includes(category as ProductCategory)) return { error: "Choose a valid product category." };
  if (!Number.isFinite(price) || price < 0.01 || price > 100000) return { error: "Enter a valid price greater than zero." };

  return {
    value: {
      name,
      description,
      sku,
      category: category as ProductCategory,
      priceCents: Math.round(price * 100),
    },
  };
}
