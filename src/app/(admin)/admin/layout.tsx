import type { ReactNode } from "react";
import Link from "next/link";
import { requireAdministrator } from "@/lib/auth/authorization";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdministrator();
  return <div className="min-h-screen"><header className="border-b bg-card"><div className="mx-auto flex max-w-5xl justify-between px-6 py-4"><Link href="/" className="font-semibold tracking-tight">morrow<span className="text-amber-500">.</span></Link><Link href="/account" className="text-sm text-muted-foreground hover:text-primary">Back to account</Link></div></header><main className="mx-auto max-w-5xl px-6 py-10">{children}</main></div>;
}
