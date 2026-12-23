import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { isAdministrator } from "@/lib/auth/authorization";
import { getProductsCollection } from "@/lib/products/database";
import { deleteProductImages, getProductImageFiles, uploadProductImages, validateProductImages } from "@/lib/products/images";
import { toProductView } from "@/lib/products/types";
import { readProductInput } from "@/lib/products/validation";
import { archiveStripeProduct, createStripeProduct } from "@/lib/products/stripe";

export async function GET() {
  if (!(await isAdministrator())) return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  try {
    const products = await (await getProductsCollection()).find({}).sort({ createdAt: -1 }).toArray();
    return NextResponse.json(products.map(toProductView));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load products.";
    const status = message.includes("not configured") ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function POST(request: Request) {
  if (!(await isAdministrator())) return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  let uploadedUrls: string[] = [];
  let productId: string | undefined;
  let stripeIds: { stripeProductId: string; stripePriceId: string } | undefined;
  try {
    const formData = await request.formData();
    const input = readProductInput(formData);
    if (!input.value) return NextResponse.json({ error: input.error }, { status: 400 });
    const files = getProductImageFiles(formData);
    const imageError = validateProductImages(files, true);
    if (imageError) return NextResponse.json({ error: imageError }, { status: 400 });

    const products = await getProductsCollection();
    await products.createIndex({ sku: 1 }, { unique: true });
    const duplicate = await products.findOne({ sku: input.value.sku });
    if (duplicate) return NextResponse.json({ error: "That SKU is already in use." }, { status: 409 });

    productId = new ObjectId().toHexString();
    uploadedUrls = await uploadProductImages(productId, files);
    stripeIds = await createStripeProduct(input.value, productId);
    const now = new Date();
    const product = {
      _id: new ObjectId(productId),
      ...input.value,
      ...stripeIds,
      imageUrls: uploadedUrls,
      createdAt: now,
      updatedAt: now,
    };
    await products.insertOne(product);
    return NextResponse.json({ id: productId }, { status: 201 });
  } catch (error) {
    if (stripeIds) await archiveStripeProduct(stripeIds).catch(() => undefined);
    if (uploadedUrls.length && productId) {
      await deleteProductImages(productId, uploadedUrls).catch(() => undefined);
    }
    const message = error instanceof Error ? error.message : "Could not create the product.";
    const status = message.includes("not configured") ? 503 : message.includes("E11000") ? 409 : 500;
    return NextResponse.json({ error: status === 500 ? "Could not create the product. Check the MongoDB and Blob setup." : message }, { status });
  }
}
