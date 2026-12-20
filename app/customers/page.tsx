import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/marketing/Shell";
import { PageHero } from "@/components/marketing/Bits";
import { SOLUTIONS } from "@/lib/site";
export const metadata: Metadata = { title: "Use cases" };
export default function Customers() {
  return (
    <Shell>
      <PageHero eyebrow="Use cases" title="Where teams put ExtractEase to work." sub="Customer stories will appear here as teams go live. Until then, these are the workflows ExtractEase is built for." cta={false} />
      <section className="bg-paper"><div className="mx-auto grid max-w-page gap-5 px-5 pb-24 pt-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12">
        {SOLUTIONS.map((s) => (
          <Link key={s.slug} href={`/solutions/${s.slug}`} className="card group p-8 transition-shadow hover:shadow-xl"><div className="eyebrow">{s.eyebrow}</div><h3 className="mt-4 text-2xl font-medium">{s.name}</h3><p className="mt-3 text-ink-muted">{s.headline}</p><span className="mt-6 inline-block text-brand">Explore →</span></Link>))}
      </div></section>
    </Shell>
  );
}
