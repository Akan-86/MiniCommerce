import { ObjectId } from "mongodb";
import { getProductsCollection } from "@/lib/products/database";
import { getStripe } from "@/lib/products/stripe";

export async function POST(request: Request) {
  let body: { items?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid cart." }, { status: 400 });
  }
  if (!Array.isArray(body?.items) || !body.items.length || body.items.length > 50) {
    return Response.json({ error: "Add between 1 and 50 products to your cart." }, { status: 400 });
  }
  const quantities = new Map<string, number>();
  for (const item of body.items) {
    if (!item || typeof item.id !== "string" || !/^[a-fA-F0-9]{24}$/.test(item.id) ||
        !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) {
      return Response.json({ error: "Invalid cart item." }, { status: 400 });
    }
    const id = item.id.toLowerCase();
    const quantity = (quantities.get(id) ?? 0) + item.quantity;
    if (quantity > 99) return Response.json({ error: "Quantity cannot exceed 99." }, { status: 400 });
    quantities.set(id, quantity);
  }
  try {
    const products = await (await getProductsCollection()).find({
      _id: { $in: [...quantities.keys()].map((id) => new ObjectId(id)) },
    }).toArray();
    if (products.length !== quantities.size || products.some((product) => !product.stripePriceId || !product.stripeProductId)) {
      return Response.json({ error: "A product is unavailable. Update your cart." }, { status: 409 });
    }
    const baseUrl = (process.env.APP_BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: products.map((product) => ({
        price: product.stripePriceId!,
        quantity: quantities.get(product._id.toHexString())!,
      })),
      success_url: `${baseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/checkout/cancel`,
    });
    return Response.json({ url: session.url });
  } catch {
    return Response.json({ error: "Checkout is unavailable. Please check the Stripe and database setup." }, { status: 503 });
  }
}
