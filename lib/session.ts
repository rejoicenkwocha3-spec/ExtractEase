import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export async function requireUser() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  let { data: profile } = await sb.from("profiles").select("*").eq("id", user.id).maybeSingle();
  if (!profile) profile = { id: user.id, email: user.email, full_name: user.user_metadata?.full_name ?? null, company: null, plan: "free", credits: 0 };
  return { sb, user, profile };
}
