"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/marketing/Header";

type Mode = "login" | "signup" | "forgot" | "reset";
const COPY: Record<Mode, { t: string; b: string }> = {
  login: { t: "Welcome back", b: "Sign in" }, signup: { t: "Create your account", b: "Create account" },
  forgot: { t: "Reset your password", b: "Send reset link" }, reset: { t: "Choose a new password", b: "Update password" },
};
function Inner({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [name, setName] = useState("");
  const [err, setErr] = useState(""); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const plan = sp.get("plan"); const next = sp.get("next") || (plan ? `/dashboard/billing?plan=${plan}` : "/dashboard");
  const origin = typeof window !== "undefined" ? window.location.origin : "";

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setMsg(""); setBusy(true);
    const sb = createClient();
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === "signup") {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` } });
        if (error) throw error;
        if (data.session) { router.replace(next); router.refresh(); } else setMsg("Check your email for a confirmation link to finish creating your account.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setMsg("If an account exists for that email, a reset link is on its way.");
      } else {
        if (password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        router.replace("/dashboard");
      }
    } catch (e) { setErr(e instanceof Error ? e.message : "Something went wrong."); } finally { setBusy(false); }
  }
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center bg-white px-6 py-12 sm:px-16">
        <div className="mx-auto w-full max-w-md">
          <Logo />
          <h1 className="mt-12 text-4xl font-medium tracking-tight">{COPY[mode].t}</h1>
          {mode === "signup" && <p className="mt-2 text-ink-muted">50 free credits, no card required.</p>}
          <form onSubmit={submit} className="mt-8 space-y-5">
            {mode === "signup" && <div><label className="label" htmlFor="n">Full name</label><input id="n" className="input" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" /></div>}
            {mode !== "reset" && <div><label className="label" htmlFor="e">Work email</label><input id="e" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></div>}
            {mode !== "forgot" && <div><div className="flex justify-between"><label className="label" htmlFor="p">{mode === "reset" ? "New password" : "Password"}</label>{mode === "login" && <Link href="/forgot-password" className="text-sm text-brand">Forgot?</Link>}</div><input id="p" type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={mode === "login" ? 1 : 8} autoComplete={mode === "login" ? "current-password" : "new-password"} /></div>}
            {err && <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">{err}</p>}
            {msg && <p role="status" className="rounded bg-green-50 p-3 text-sm text-green-800">{msg}</p>}
            <button disabled={busy} className="btn-primary w-full py-3.5 disabled:opacity-60">{busy ? "Please wait…" : COPY[mode].b}</button>
          </form>
          <p className="mt-6 text-sm text-ink-muted">
            {mode === "login" && <>New to ExtractEase? <Link href="/signup" className="text-brand">Create an account</Link></>}
            {mode === "signup" && <>Already have an account? <Link href="/login" className="text-brand">Sign in</Link></>}
            {(mode === "forgot" || mode === "reset") && <Link href="/login" className="text-brand">← Back to sign in</Link>}
          </p>
        </div>
      </div>
      <div className="hidden flex-col justify-center bg-navy-deep p-16 text-white lg:flex">
        <div className="eyebrow !text-brand-soft">ExtractEase</div>
        <p className="mt-6 max-w-lg text-4xl font-medium leading-tight tracking-tight">Turn documents into structured data, without retyping a thing.</p>
        <ul className="mt-10 space-y-3 text-lg text-white/70"><li>→ Define the fields you need once</li><li>→ Upload PDFs and images</li><li>→ Review, correct and export</li></ul>
      </div>
    </div>
  );
}
export const AuthForm = ({ mode }: { mode: Mode }) => <Suspense><Inner mode={mode} /></Suspense>;
