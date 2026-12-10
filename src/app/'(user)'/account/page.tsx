import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireSignedInUser } from "@/lib/auth/authorization";

export default async function AccountPage() {
  const user = await requireSignedInUser();
  return <><p className="text-sm font-medium text-primary">Your account</p><h1 className="mt-2 text-3xl font-semibold">Hello, {user.given_name ?? user.name ?? "there"}</h1><p className="mt-2 text-muted-foreground">Manage your Morrow profile and account preferences.</p><div className="mt-8 grid gap-4 sm:grid-cols-2"><Card className="rounded-2xl"><CardHeader><CardTitle>Profile</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">{user.email ?? "Email not available"}</CardContent></Card><Card className="rounded-2xl"><CardHeader><CardTitle>Settings</CardTitle></CardHeader><CardContent><Link className="text-sm font-medium text-primary hover:underline" href="/account/settings">View and update your profile settings →</Link></CardContent></Card></div></>;
}
