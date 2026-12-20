import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Shell } from "@/components/marketing/Shell";
import { PageHero, Grid3, Steps } from "@/components/marketing/Bits";
import { SOLUTIONS } from "@/lib/site";
export const dynamicParams = false;
export const generateStaticParams = () => SOLUTIONS.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const s = SOLUTIONS.find((x) => x.slug === slug); return { title: s?.name };
}
export default async function Solution({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const s = SOLUTIONS.find((x) => x.slug === slug); if (!s) notFound();
  return (
    <Shell>
      <PageHero eyebrow={s.eyebrow} title={s.headline} sub={s.sub} />
      <section className="bg-paper"><div className="mx-auto grid max-w-page gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-24">
        <div><h2 className="h-section">Fields it reads for you</h2><p className="lede mt-5 !text-ink/60">Start from these, or define your own schema in the app.</p>
          <div className="mt-8 flex flex-wrap gap-2.5">{s.fields.map((f) => <span key={f} className="rounded-full border border-ink/20 bg-white px-4 py-2 text-[15px]">{f}</span>)}</div></div>
        <div className="card p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,.2)]"><div className="eyebrow">{s.sample.title}</div>
          <dl className="mt-5 divide-y divide-line">{s.sample.rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-3.5"><dt className="text-ink-muted">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl>
          <p className="mt-4 text-xs text-ink-muted">Illustrative example of structured output.</p></div>
      </div></section>
      <Steps title={`How ${s.name.toLowerCase()} runs on ExtractEase`} items={s.steps} />
      <Grid3 title="What changes for your team" items={s.outcomes} />
      <section className="bg-white"><div className="mx-auto max-w-page px-5 pb-16 sm:px-8 lg:px-12"><div className="eyebrow mb-4">More solutions</div><div className="flex flex-wrap gap-3">{SOLUTIONS.filter((x) => x.slug !== s.slug).map((x) => <Link key={x.slug} href={`/solutions/${x.slug}`} className="rounded-full border border-ink/20 px-5 py-2.5 hover:bg-ink hover:text-white">{x.name}</Link>)}</div></div></section>
    </Shell>
  );
}
