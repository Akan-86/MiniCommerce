import Link from "next/link";
import { ArrowRight, PackagePlus, Boxes } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminPage() {
  return <><p className="text-sm font-medium text-primary">Morrow administration</p><h1 className="mt-2 text-3xl font-semibold">Store dashboard</h1><p className="mt-2 text-muted-foreground">Manage the products shown in your store.</p><div className="mt-8 grid gap-4 sm:grid-cols-2"><Card className="rounded-2xl"><CardHeader><Boxes className="mb-2 size-5 text-primary" /><CardTitle>Products</CardTitle></CardHeader><CardContent><Link href="/admin/products" className="text-sm font-medium text-primary hover:underline">View and manage products <ArrowRight className="ml-1 inline size-4" /></Link></CardContent></Card><Card className="rounded-2xl"><CardHeader><PackagePlus className="mb-2 size-5 text-primary" /><CardTitle>Add a product</CardTitle></CardHeader><CardContent><Link href="/admin/products/new" className="text-sm font-medium text-primary hover:underline">Create a product with images <ArrowRight className="ml-1 inline size-4" /></Link></CardContent></Card></div></>;
}
