import type { ReactNode } from "react";
import Link from "next/link";
import { requireSignedInUser } from "@/lib/auth/authorization";

export default async function AccountLayout({ children }: { children: ReactNode }) {
  const user = await requireSignedInUser();
  return <div className="min-h-screen"><header className="border-b bg-card"><div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"><Link href="/" className="font-semibold tracking-tight">morrow<span className="text-amber-500">.</span></Link><div className="flex items-center gap-4 text-sm"><span className="hidden text-muted-foreground sm:inline">{user.name ?? user.email}</span><a href="/auth/logout" className="hover:text-primary">Sign out</a></div></div></header><main className="mx-auto max-w-5xl px-6 py-10">{children}</main></div>;
}
