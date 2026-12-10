import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const signup = params.screen_hint === "signup";
  return <main className="flex min-h-screen items-center justify-center px-6 py-12"><div className="w-full max-w-md"><Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Back to Morrow</Link><Card className="rounded-3xl"><CardHeader className="space-y-3"><div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground"><ShoppingBag className="size-5" /></div><CardTitle className="text-2xl">{signup ? "Create your account" : "Welcome back"}</CardTitle><CardDescription>Sign in or create an account to access your personal Morrow space.</CardDescription></CardHeader><CardContent className="space-y-4"><Button className="w-full" render={<a href={`/auth/login${signup ? "?screen_hint=signup" : ""}`} />}>{signup ? "Continue to sign up" : "Continue to sign in"}</Button><p className="text-center text-sm text-muted-foreground">{signup ? "Already have an account?" : "New to Morrow?"} <Link className="font-medium text-primary underline-offset-4 hover:underline" href={signup ? "/login" : "/login?screen_hint=signup"}>{signup ? "Sign in" : "Create an account"}</Link></p></CardContent></Card><p className="mt-5 text-center text-xs text-muted-foreground">Secure account access is provided by Auth0.</p></div></main>;
}
