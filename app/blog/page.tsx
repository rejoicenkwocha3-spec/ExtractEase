import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/marketing/Shell";
import { PageHero } from "@/components/marketing/Bits";
import { POSTS } from "@/lib/posts";
export const metadata: Metadata = { title: "Blog" };
export default function Blog() {
  return (<Shell cta={false}><PageHero eyebrow="Blog" title="Notes on automating document work." cta={false} />
    <section className="bg-paper"><div className="mx-auto grid max-w-page gap-5 px-5 pb-24 pt-8 sm:px-8 md:grid-cols-3 lg:px-12">
      {POSTS.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="card p-8 transition-shadow hover:shadow-xl"><div className="font-mono text-xs text-ink-muted">{p.date} · {p.read}</div><h3 className="mt-4 text-2xl font-medium leading-tight">{p.title}</h3><p className="mt-3 text-ink-muted">{p.excerpt}</p></Link>)}
    </div></section></Shell>);
}
