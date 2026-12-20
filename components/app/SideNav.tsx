"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, ScanText, Files, Workflow, CreditCard, Settings, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/marketing/Header";

const LINKS = [["/dashboard", "Overview", LayoutDashboard], ["/dashboard/extract", "Extract", ScanText], ["/dashboard/documents", "Documents", Files], ["/dashboard/workflows", "Workflows", Workflow], ["/dashboard/billing", "Billing", CreditCard], ["/dashboard/settings", "Settings", Settings]] as const;
export function SideNav({ email, plan, credits }: { email: string; plan: string; credits: number }) {
  const p = usePathname(); const r = useRouter();
  async function out() { await createClient().auth.signOut(); r.replace("/"); r.refresh(); }
  return (
    <aside className="flex shrink-0 flex-col border-b border-line bg-white md:sticky md:top-0 md:h-screen md:w-64 md:border-b-0 md:border-r">
      <div className="p-5"><Logo /></div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-1 md:flex-col md:overflow-visible">
        {LINKS.map(([h, l, I]) => { const on = h === "/dashboard" ? p === h : p.startsWith(h);
          return <Link key={h} href={h} className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-[15px] ${on ? "bg-brand-light font-medium text-brand-dark" : "text-ink/75 hover:bg-paper"}`}><I size={18} />{l}</Link>; })}
      </nav>
      <div className="hidden border-t border-line p-4 md:block">
        <div className="rounded-lg bg-paper p-3 text-sm"><div className="text-ink-muted">Credits</div><div className="text-2xl font-medium">{credits}</div><div className="font-mono text-[11px] uppercase tracking-widest text-brand">{plan} plan</div></div>
        <div className="mt-3 truncate text-xs text-ink-muted">{email}</div>
        <button onClick={out} className="mt-2 flex items-center gap-2 text-sm text-ink/70 hover:text-ink"><LogOut size={15} />Sign out</button>
      </div>
      <button onClick={out} className="flex items-center gap-2 border-t border-line px-5 py-3 text-sm md:hidden"><LogOut size={15} />Sign out ({credits} credits)</button>
    </aside>
  );
}
