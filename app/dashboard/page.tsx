import Link from "next/link";
import { requireUser } from "@/lib/session";
import { PageTitle, Empty, StatusPill } from "@/components/app/ui";
import { planById } from "@/lib/plans";

export default async function Overview() {
  const { sb, user, profile } = await requireUser();
  const [{ count: total }, { count: ok }, { count: wf }, { data: recent }, { data: usage }] = await Promise.all([
    sb.from("documents").select("*", { count: "exact", head: true }),
    sb.from("documents").select("*", { count: "exact", head: true }).eq("status", "completed"),
    sb.from("schemas").select("*", { count: "exact", head: true }),
    sb.from("documents").select("id,file_name,status,schema_name,created_at").order("created_at", { ascending: false }).limit(6),
    sb.from("usage_events").select("credits,kind,created_at").eq("kind", "extraction").gte("created_at", new Date(Date.now() - 14 * 864e5).toISOString()),
  ]);
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * 864e5); return d.toISOString().slice(0, 10); });
  const byDay = days.map((d) => (usage ?? []).filter((u) => u.created_at.slice(0, 10) === d).reduce((a, u) => a + Math.abs(u.credits), 0));
  const max = Math.max(1, ...byDay);
  const plan = planById(profile.plan);
  const name = profile.full_name || user.email?.split("@")[0];
  return (
    <>
      <PageTitle t={`Welcome, ${name}`} sub="Here is what your agents have been doing."><Link href="/dashboard/extract" className="btn-primary">Extract a document</Link></PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[["Credits remaining", profile.credits], ["Documents processed", total ?? 0], ["Successful runs", ok ?? 0], ["Workflows", wf ?? 0]].map(([l, v]) => <div key={l as string} className="card p-6"><div className="text-sm text-ink-muted">{l}</div><div className="mt-2 text-4xl font-medium tracking-tight">{v}</div></div>)}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <div className="card p-6"><div className="flex justify-between"><h2 className="text-lg font-medium">Credits used, last 14 days</h2><span className="text-sm text-ink-muted">{plan.name} plan</span></div>
          <div className="mt-6 flex h-40 items-end gap-2" role="img" aria-label="Daily credits used">{byDay.map((v, i) => <div key={i} className="flex flex-1 flex-col items-center justify-end gap-1"><div className="w-full rounded-t bg-brand" style={{ height: `${(v / max) * 100}%`, minHeight: v ? 4 : 2, opacity: v ? 1 : 0.15 }} title={`${days[i]}: ${v}`} /></div>)}</div>
          <div className="mt-2 flex justify-between text-xs text-ink-muted"><span>{days[0].slice(5)}</span><span>{days[13].slice(5)}</span></div></div>
        <div className="card p-6"><h2 className="text-lg font-medium">Recent documents</h2>
          {!recent?.length ? <p className="mt-4 text-ink-muted">No documents yet. <Link href="/dashboard/extract" className="text-brand">Run your first extraction →</Link></p> :
            <ul className="mt-4 divide-y divide-line">{recent.map((d) => <li key={d.id}><Link href={`/dashboard/documents/${d.id}`} className="flex items-center justify-between gap-3 py-3 hover:text-brand"><span className="truncate">{d.file_name}</span><StatusPill s={d.status} /></Link></li>)}</ul>}</div>
      </div>
      {profile.credits < 5 && <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-5">You are running low on credits. <Link href="/dashboard/billing" className="font-medium text-brand">Upgrade your plan →</Link></div>}
      {!wf && <div className="mt-6"><Empty t="Create your first workflow" d="A workflow defines the fields to extract. Set one up before you run a document."><Link href="/dashboard/workflows" className="btn-outline">Go to Workflows</Link></Empty></div>}
    </>
  );
}
