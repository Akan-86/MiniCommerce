"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function removeProduct() {
    if (!window.confirm(`Delete “${name}” and its stored images? This cannot be undone.`)) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not delete product.");
      router.refresh();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not delete product.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="text-right"><Button type="button" variant="outline" disabled={busy} onClick={removeProduct} className="h-9 rounded-lg border-rose-200 text-rose-700 hover:bg-rose-50">{busy ? "Deleting…" : "Delete"}</Button>{error && <p role="alert" className="mt-1 max-w-48 text-xs text-rose-700">{error}</p>}</div>;
}
