"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export function ProfileForm({ id, email, name, company }: { id: string; email: string; name: string; company: string }) {
  const r = useRouter(); const [n, setN] = useState(name); const [c, setC] = useState(company); const [m, setM] = useState("");
  const [pw, setPw] = useState(""); const [pm, setPm] = useState("");
  async function save(e: React.FormEvent) { e.preventDefault(); const { error } = await createClient().from("profiles").update({ full_name: n, company: c }).eq("id", id); setM(error ? error.message : "Saved."); r.refresh(); }
  async function change(e: React.FormEvent) { e.preventDefault(); if (pw.length < 8) return setPm("Use at least 8 characters."); const { error } = await createClient().auth.updateUser({ password: pw }); setPm(error ? error.message : "Password updated."); setPw(""); }
  return (<div className="grid max-w-4xl gap-6 lg:grid-cols-2">
    <form onSubmit={save} className="card space-y-5 p-8"><h2 className="text-lg font-medium">Profile</h2><div><label className="label">Email</label><input className="input bg-paper" value={email} disabled /></div><div><label className="label" htmlFor="fn">Full name</label><input id="fn" className="input" value={n} onChange={(e) => setN(e.target.value)} /></div><div><label className="label" htmlFor="co">Company</label><input id="co" className="input" value={c} onChange={(e) => setC(e.target.value)} /></div>{m && <p role="status" className="text-sm text-ink-muted">{m}</p>}<button className="btn-primary">Save</button></form>
    <form onSubmit={change} className="card space-y-5 p-8"><h2 className="text-lg font-medium">Change password</h2><div><label className="label" htmlFor="np">New password</label><input id="np" type="password" className="input" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" /></div>{pm && <p role="status" className="text-sm text-ink-muted">{pm}</p>}<button className="btn-outline">Update password</button></form>
  </div>);
}
