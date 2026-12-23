"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function SyncStripeButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function sync() {
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/admin/products/sync-stripe", { method: "POST" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Sync failed.");
      setMessage(`Synced ${result.synced} products. Failed: ${result.failed}.`);
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Sync failed.");
    } finally {
      setBusy(false);
    }
  }
  return <div><button type="button" onClick={sync} disabled={busy} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold disabled:opacity-50">{busy ? "Syncing…" : "Sync existing products to Stripe"}</button>{message && <p role="status" className="mt-2 text-sm text-slate-600">{message}</p>}</div>;
}
