import { ProfileForm } from "@/components/profile-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { requireSignedInUser } from "@/lib/auth/authorization";

export default async function SettingsPage() {
  const user = await requireSignedInUser();
  return <><p className="text-sm font-medium text-primary">Account settings</p><h1 className="mt-2 text-3xl font-semibold">Your profile</h1><p className="mt-2 text-muted-foreground">Update the profile details Auth0 allows you to edit.</p><Card className="mt-8 max-w-2xl rounded-2xl"><CardHeader><CardTitle>Personal details</CardTitle></CardHeader><CardContent><ProfileForm initialProfile={{ name: user.name ?? "", given_name: user.given_name ?? "", family_name: user.family_name ?? "", nickname: user.nickname ?? "", email: user.email ?? "" }} /></CardContent></Card></>;
}
