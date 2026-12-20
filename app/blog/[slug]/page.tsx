import { notFound } from "next/navigation";
import { Shell } from "@/components/marketing/Shell";
import { PageHero, Prose } from "@/components/marketing/Bits";
import { POSTS } from "@/lib/posts";
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = POSTS.find((x) => x.slug === slug); if (!p) notFound();
  return (<Shell><PageHero eyebrow={`${p.date} · ${p.read}`} title={p.title} cta={false} /><Prose>{p.body.map((b, i) => <p key={i}>{b}</p>)}</Prose></Shell>);
}
