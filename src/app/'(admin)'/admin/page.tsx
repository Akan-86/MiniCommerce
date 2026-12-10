import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminPage() {
  return <><p className="text-sm font-medium text-primary">Administration</p><h1 className="mt-2 text-3xl font-semibold">Admin area</h1><p className="mt-2 text-muted-foreground">This protected area is ready for the admin features required in later lessons.</p><Card className="mt-8 max-w-2xl rounded-2xl"><CardHeader><CardTitle>Access control is enabled</CardTitle></CardHeader><CardContent className="text-sm text-muted-foreground">Only a signed-in user with the configured admin role can open this page.</CardContent></Card></>;
}
