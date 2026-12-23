import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { isAdministrator } from "@/lib/auth/authorization";
import { getProductsCollection } from "@/lib/products/database";
import { deleteProductImages, getProductImageFiles, uploadProductImages, validateProductImages } from "@/lib/products/images";
import { toProductView } from "@/lib/products/types";
import { readProductInput } from "@/lib/products/validation";
import { archiveStripeProduct, updateStripeProduct } from "@/lib/products/stripe";

type Context = RouteContext<"/api/admin/products/[id]">;

export async function GET(_request: Request, context: Context) {
  if (!(await isAdministrator())) return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  const { id } = await context.params;
  if (!ObjectId.isValid(id)) return NextResponse.json({ error: "Product not found." }, { status: 404 });
  try {
    const product = await (await getProductsCollection()).findOne({ _id: new ObjectId(id) });
    if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    return NextResponse.json(toProductView(product));
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load product.";
    return NextResponse.json({ error: message }, { status: message.includes("not configured") ? 503 : 500 });
  }
}

export async function PATCH(request: Request, context: Context) {
  if (!(await isAdministrator())) return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  const { id } = await context.params;
  if (!ObjectId.isValid(id)) return NextResponse.json({ error: "Product not found." }, { status: 404 });
  let uploadedUrls: string[] = [];
  let productUpdated = false;
  try {
    const formData = await request.formData();
    const input = readProductInput(formData);
    if (!input.value) return NextResponse.json({ error: input.error }, { status: 400 });
    const newFiles = getProductImageFiles(formData);
    const imageError = validateProductImages(newFiles, false);
    if (imageError) return NextResponse.json({ error: imageError }, { status: 400 });

    let removeImageUrls: unknown;
    try {
      removeImageUrls = JSON.parse(String(formData.get("removeImageUrls") ?? "[]"));
    } catch {
      return NextResponse.json({ error: "Invalid image changes." }, { status: 400 });
    }
    if (!Array.isArray(removeImageUrls) || removeImageUrls.some((url) => typeof url !== "string")) {
      return NextResponse.json({ error: "Invalid image changes." }, { status: 400 });
    }

    const products = await getProductsCollection();
    const productObjectId = new ObjectId(id);
    const current = await products.findOne({ _id: productObjectId });
    if (!current) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    const removed = removeImageUrls as string[];
    if (removed.some((url) => !current.imageUrls.includes(url))) {
      return NextResponse.json({ error: "An image does not belong to this product." }, { status: 400 });
    }
    const keptUrls = current.imageUrls.filter((url) => !removed.includes(url));
    if (keptUrls.length + newFiles.length === 0) {
      return NextResponse.json({ error: "A product must keep at least one image." }, { status: 400 });
    }

    uploadedUrls = await uploadProductImages(id, newFiles);
    const stripeIds = await updateStripeProduct(current, input.value);
    await products.updateOne(
      { _id: productObjectId },
      { $set: { name: input.value.name, description: input.value.description, category: input.value.category, priceCents: input.value.priceCents, ...stripeIds, imageUrls: [...keptUrls, ...uploadedUrls], updatedAt: new Date() } },
    );
    productUpdated = true;
    if (removed.length) {
      try {
        await deleteProductImages(id, removed);
      } catch {
        return NextResponse.json({ error: "Product details were saved, but an old image could not be removed from Blob. Refresh the page and retry removing it." }, { status: 502 });
      }
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    if (uploadedUrls.length && !productUpdated) await deleteProductImages(id, uploadedUrls).catch(() => undefined);
    const message = error instanceof Error ? error.message : "Could not update the product.";
    const status = message.includes("not configured") ? 503 : 500;
    return NextResponse.json({ error: status === 500 ? "Could not update the product. Check the database and image storage." : message }, { status });
  }
}

export async function DELETE(_request: Request, context: Context) {
  if (!(await isAdministrator())) return NextResponse.json({ error: "Administrator access required." }, { status: 403 });
  const { id } = await context.params;
  if (!ObjectId.isValid(id)) return NextResponse.json({ error: "Product not found." }, { status: 404 });
  try {
    const products = await getProductsCollection();
    const productObjectId = new ObjectId(id);
    const product = await products.findOne({ _id: productObjectId });
    if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });

    await archiveStripeProduct(product);
    await deleteProductImages(id, product.imageUrls);
    await products.deleteOne({ _id: productObjectId });
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not delete the product.";
    const status = message.includes("not configured") ? 503 : 500;
    return NextResponse.json({ error: status === 500 ? "Could not delete the product and its images. Please retry." : message }, { status });
  }
}
