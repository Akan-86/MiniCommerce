import { del, put } from "@vercel/blob";

export const maxProductImages = 4;
export const maxProductImageBytes = 4 * 1024 * 1024;
export const allowedProductImageTypes = ["image/jpeg", "image/png", "image/webp"];

export function getProductImageFiles(formData: FormData): File[] {
  return formData.getAll("images").filter((value): value is File => value instanceof File && value.size > 0);
}

export function validateProductImages(files: File[], required: boolean) {
  if (required && files.length === 0) return "Upload at least one product image.";
  if (files.length > maxProductImages) return `You can upload up to ${maxProductImages} images.`;
  const totalBytes = files.reduce((sum, file) => sum + file.size, 0);
  if (totalBytes > maxProductImageBytes) return "The combined image size must be 4 MB or less.";
  if (files.some((file) => !allowedProductImageTypes.includes(file.type))) {
    return "Images must be JPG, PNG, or WebP files.";
  }
  return null;
}

export async function uploadProductImages(productId: string, files: File[]) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) throw new Error("Vercel Blob is not configured. Add BLOB_READ_WRITE_TOKEN to .env.local.");

  const uploaded: string[] = [];
  try {
    for (const file of files) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-80) || "image";
      const blob = await put(`products/${productId}/${crypto.randomUUID()}-${safeName}`, file, {
        access: "public",
        contentType: file.type,
        token,
      });
      uploaded.push(blob.url);
    }
    return uploaded;
  } catch (error) {
    if (uploaded.length) await deleteProductImages(productId, uploaded).catch(() => undefined);
    throw error;
  }
}

export async function deleteProductImages(productId: string, urls: string[]) {
  if (!urls.length) return;
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) throw new Error("Vercel Blob is not configured. Add BLOB_READ_WRITE_TOKEN to .env.local.");

  const isOwnedProductImage = urls.every((url) => {
    try {
      const parsed = new URL(url);
      return parsed.protocol === "https:" &&
        parsed.hostname.endsWith(".public.blob.vercel-storage.com") &&
        parsed.pathname.startsWith(`/products/${productId}/`);
    } catch {
      return false;
    }
  });
  if (!isOwnedProductImage) throw new Error("One or more image URLs are not managed by this product.");
  await del(urls, { token });
}
