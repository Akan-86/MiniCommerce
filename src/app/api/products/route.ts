import { getProductsCollection } from "@/lib/products/database";
import { toCatalogProduct } from "@/lib/products/catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await (await getProductsCollection()).find({}).sort({ createdAt: -1 }).toArray();
    return Response.json(products.map(toCatalogProduct));
  } catch {
    return Response.json({ error: "The product catalog is currently unavailable." }, { status: 503 });
  }
}
