import { redirect } from "next/navigation";
import { auth0 } from "@/lib/auth0";

const rolesClaim = "https://morrow.store/roles";

export async function requireSignedInUser() {
  if (!auth0) redirect("/login?auth=setup-required");
  const session = await auth0.getSession();
  if (!session?.user) redirect("/login");
  return session.user;
}

export async function requireAdministrator() {
  const user = await requireSignedInUser();
  const roles = user[rolesClaim];
  if (!Array.isArray(roles) || !roles.includes("admin")) redirect("/account?access=admin-only");
  return user;
}

export async function isAdministrator() {
  if (!auth0) return false;
  const session = await auth0.getSession();
  const roles = session?.user?.[rolesClaim];
  return Array.isArray(roles) && roles.includes("admin");
}
