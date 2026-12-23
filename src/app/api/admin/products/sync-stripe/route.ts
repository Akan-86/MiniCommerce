import { isAdministrator } from "@/lib/auth/authorization";
import { getProductsCollection } from "@/lib/products/database";
import { updateStripeProduct } from "@/lib/products/stripe";

export async function POST() {
  if (!(await isAdministrator())) return Response.json({ error: "Administrator access required." }, { status: 403 });
  try {
    const collection = await getProductsCollection();
    const products = await collection.find({
      $or: [{ stripeProductId: { $exists: false } }, { stripePriceId: { $exists: false } }],
    }).toArray();
    let synced = 0;
    let failed = 0;
    for (const product of products) {
      try {
        const ids = await updateStripeProduct(product, product);
        await collection.updateOne({ _id: product._id }, { $set: { ...ids, updatedAt: new Date() } });
        synced++;
      } catch {
        failed++;
      }
    }
    return Response.json({ synced, failed });
  } catch {
    return Response.json({ error: "Could not sync products. Check the service setup." }, { status: 503 });
  }
}
