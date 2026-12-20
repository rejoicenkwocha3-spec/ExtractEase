import Link from "next/link";
import { Check } from "lucide-react";
import { requireUser } from "@/lib/session";
import { PageTitle } from "@/components/app/ui";
import { PLANS, planById, checkoutUrl } from "@/lib/plans";

export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan: want } = await searchParams; const { sb, user, profile } = await requireUser();
  const cur = planById(profile.plan);
  const [{ data: subs }, { data: ledger }] = await Promise.all([
    sb.from("subscriptions").select("plan,amount_cents,created_at").order("created_at", { ascending: false }).limit(10),
    sb.from("usage_events").select("kind,credits,note,created_at").order("created_at", { ascending: false }).limit(15),
  ]);
  return (
    <>
      <PageTitle t="Billing" sub="Your plan, credits and payment history." />
      <div className="card flex flex-wrap items-center justify-between gap-4 p-6"><div><div className="text-sm text-ink-muted">Current plan</div><div className="text-3xl font-medium">{cur.name}</div></div><div className="text-right"><div className="text-sm text-ink-muted">Credits remaining</div><div className="text-3xl font-medium">{profile.credits}</div></div></div>
      {want && want !== profile.plan && <p className="mt-4 rounded-lg bg-brand-light p-4 text-brand-dark">You chose the <b>{planById(want).name}</b> plan. Complete checkout below. Your credits are added automatically once Stripe confirms payment.</p>}
      <h2 className="mb-4 mt-10 text-xl font-medium">Plans</h2>
      <div className="grid gap-4 md:grid-cols-3">{PLANS.filter((p) => p.id !== "free").map((p) => (
        <div key={p.id} className={`card flex flex-col p-6 ${want === p.id ? "ring-2 ring-brand" : ""}`}><h3 className="text-xl font-medium">{p.name}</h3><div className="mt-2 text-4xl font-medium">${p.price}<span className="text-base text-ink-muted"> / mo</span></div>
          <ul className="my-5 flex-1 space-y-2 text-[15px]">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-1 shrink-0 text-brand" />{f}</li>)}</ul>
          {cur.id === p.id ? <span className="btn-outline pointer-events-none opacity-60">Current plan</span> : p.link ? <a href={checkoutUrl(p, user.id, user.email)} className="btn-primary">{cur.price < p.price ? "Upgrade" : "Switch"} to {p.name}</a> : <span className="text-sm text-ink-muted">Checkout not configured.</span>}</div>))}</div>
      <p className="mt-3 text-sm text-ink-muted">Payments are processed by Stripe. Your plan changes only after Stripe confirms payment to our server, never from the redirect alone. It can take a minute to appear.</p>
      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        <div className="card p-6"><h2 className="text-lg font-medium">Payment history</h2>{!subs?.length ? <p className="mt-3 text-ink-muted">No payments yet.</p> : <ul className="mt-3 divide-y divide-line">{subs.map((s, i) => <li key={i} className="flex justify-between py-3"><span>{planById(s.plan).name} · {new Date(s.created_at).toLocaleDateString()}</span><span>${((s.amount_cents ?? 0) / 100).toFixed(2)}</span></li>)}</ul>}</div>
        <div className="card p-6"><h2 className="text-lg font-medium">Credit activity</h2>{!ledger?.length ? <p className="mt-3 text-ink-muted">No activity yet.</p> : <ul className="mt-3 divide-y divide-line text-sm">{ledger.map((l, i) => <li key={i} className="flex justify-between gap-3 py-2.5"><span className="truncate">{l.note ?? l.kind}</span><span className={l.credits > 0 ? "text-green-700" : ""}>{l.credits > 0 ? "+" : ""}{l.credits}</span></li>)}</ul>}</div>
      </div>
      <p className="mt-6 text-sm text-ink-muted">Need help with billing? <Link href="/contact" className="text-brand">Contact us</Link>.</p>
    </>
  );
}
