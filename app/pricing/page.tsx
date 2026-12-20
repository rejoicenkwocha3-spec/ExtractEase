import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Shell } from "@/components/marketing/Shell";
import { PageHero } from "@/components/marketing/Bits";
import { Faq } from "@/components/home/Faq";
import { PLANS } from "@/lib/plans";
export const metadata: Metadata = { title: "Pricing" };

const FAQ = [
  ["What are credits?", "Credits are prepaid usage you spend on extractions. One standard document extraction uses 1 credit. Credits are tied to your account."],
  ["What is an extraction?", "A single run of one document through one schema: ExtractEase reads the file and returns your fields as structured data."],
  ["Is there a free trial?", "Yes. Every account starts with 50 free credits, no card required, so you can process documents before you pay."],
  ["Can I switch plans?", "Yes. You can upgrade at any time from the Billing page in your dashboard."],
  ["How do I pay?", "Plans are paid by card through Stripe checkout. Your plan and credits are applied automatically once Stripe confirms the payment."],
];
export default function Pricing() {
  return (
    <Shell>
      <PageHero eyebrow="Pricing" title={<>Pay for what runs.<br /><span className="text-ink/45">Nothing else.</span></>} sub="No platform fees. No seat licenses. Start free with 50 credits and scale as your volume grows." cta={false} />
      <section className="bg-paper">
        <div className="mx-auto grid max-w-page gap-5 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
          {PLANS.map((p) => (
            <div key={p.id} className={`flex flex-col rounded-xl border bg-white p-8 ${p.popular ? "border-brand ring-2 ring-brand/30" : "border-line"}`}>
              {p.popular && <span className="mb-3 w-fit bg-brand px-2.5 py-1 font-mono text-[10px] tracking-widest text-white">MOST POPULAR</span>}
              <h3 className="text-2xl font-medium">{p.name}</h3>
              <div className="mt-4 flex items-baseline gap-1"><span className="text-5xl font-medium tracking-tight">{p.price === 0 ? "Free" : `$${p.price}`}</span>{p.price > 0 && <span className="text-ink-muted">/ month</span>}</div>
              <p className="mt-3 text-sm text-ink-muted">{p.blurb}</p>
              <ul className="my-7 flex-1 space-y-3 text-[15px]">{p.features.map((f) => <li key={f} className="flex gap-2.5"><Check size={17} className="mt-0.5 shrink-0 text-brand" />{f}</li>)}</ul>
              <Link href={p.id === "free" ? "/signup" : `/signup?plan=${p.id}`} className={p.popular ? "btn-primary" : "btn-outline"}>{p.id === "free" ? "Get started free" : `Get ${p.name}`}</Link>
            </div>))}
        </div>
      </section>
      <section className="bg-white"><div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:px-12">
        <div className="eyebrow">How usage is calculated</div>
        <h2 className="h-section mt-4 max-w-3xl">You pay per extraction. <span className="text-ink/45">Priced in credits.</span></h2>
        <p className="lede mt-6 max-w-3xl">One document run through one schema uses one credit. If a run fails, no credit is charged. Plan credits renew monthly; credit balances never expire while your account is active.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">{[["1 credit", "Per document extraction", "PDF or image, any length up to 10 MB"], ["0 credits", "Failed extractions", "You are only charged for successful runs"], ["One pool", "Across your account", "Spend credits on any workflow"]].map(([a, b, c]) => <div key={a} className="rounded-xl bg-paper p-7"><div className="text-4xl text-brand">{a}</div><div className="mt-3 text-lg font-medium">{b}</div><div className="text-ink-muted">{c}</div></div>)}</div>
      </div></section>
      <Faq items={FAQ} title="Common questions." />
    </Shell>
  );
}
