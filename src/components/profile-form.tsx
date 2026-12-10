"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Profile = { name: string; given_name: string; family_name: string; nickname: string; email: string };
const editableFields: (keyof Profile)[] = ["name", "given_name", "family_name", "nickname"];

export function ProfileForm({ initialProfile }: { initialProfile: Profile }) {
  const [profile, setProfile] = useState(initialProfile);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const currentResponse = await fetch("/me/v1/profile");
      if (!currentResponse.ok) throw new Error("Could not load your Auth0 profile. Check the My Account API setup.");
      const current = await currentResponse.json();
      const writable = current.profile_policy?.fields ?? {};
      const updates = Object.fromEntries(editableFields.filter((key) => writable[key]?.controls?.includes("update:set")).map((key) => [key, profile[key]]));
      if (!Object.keys(updates).length) throw new Error("Auth0 has not enabled editable profile fields yet.");
      const response = await fetch("/me/v1/profile", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(updates) });
      if (!response.ok) throw new Error("Could not save your profile. Please try again.");
      setMessage("Profile saved.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return <form onSubmit={save} className="space-y-5">{(["name", "given_name", "family_name", "nickname", "email"] as const).map((key) => <div key={key} className="space-y-2"><Label htmlFor={key}>{({ name: "Display name", given_name: "First name", family_name: "Last name", nickname: "Nickname", email: "Email" })[key]}</Label><Input id={key} type={key === "email" ? "email" : "text"} value={profile[key]} disabled={key === "email"} onChange={(event) => setProfile((previous) => ({ ...previous, [key]: event.target.value }))} /></div>)}<p className="text-sm text-muted-foreground">Email changes need a separate verification flow and are not enabled here.</p><Button disabled={busy} type="submit">{busy ? "Saving…" : "Save changes"}</Button>{message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}</form>;
}
