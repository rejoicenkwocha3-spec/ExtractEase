import Link from "next/link";
export function PageHero({ eyebrow, title, sub, cta = true }: { eyebrow?: string; title: React.ReactNode; sub?: string; cta?: boolean }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        {eyebrow && <div className="eyebrow mb-6">{eyebrow}</div>}
        <h1 className="h-display !text-[40px] sm:!text-6xl lg:!text-[76px] max-w-5xl">{title}</h1>
        {sub && <p className="mt-8 max-w-3xl text-xl leading-relaxed text-ink/75 sm:text-2xl">{sub}</p>}
        {cta && <div className="mt-10 flex flex-wrap gap-3"><Link href="/signup" className="btn-primary px-7 py-4 text-lg">Get started →</Link><Link href="/login" className="btn-outline px-7 py-4 text-lg">Sign in</Link></div>}
      </div>
    </section>
  );
}
export function Grid3({ title, items, bg = "bg-paper" }: { title?: string; items: { t: string; d: string }[]; bg?: string }) {
  return (
    <section className={bg}>
      <div className="mx-auto max-w-page px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        {title && <h2 className="h-section mb-12 max-w-3xl">{title}</h2>}
        <div className="grid gap-5 md:grid-cols-3">{items.map((i, n) => (
          <div key={i.t} className="card p-8"><div className="font-mono text-sm text-brand">0{n + 1}</div><h3 className="mt-5 text-2xl font-medium">{i.t}</h3><p className="mt-3 leading-relaxed text-ink-muted">{i.d}</p></div>))}</div>
      </div>
    </section>
  );
}
export function Steps({ title, items }: { title: string; items: { t: string; d: string }[] }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-page px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <h2 className="h-section mb-12 max-w-3xl">{title}</h2>
        <div className="grid border-y border-ink/20 md:grid-cols-4">{items.map((s, i) => (
          <div key={s.t} className="border-ink/20 p-7 md:border-l first:border-l-0"><div className="font-mono text-sm text-brand">0{i + 1}</div><h3 className="mt-4 text-2xl font-medium">{s.t}</h3><p className="mt-3 text-ink-muted">{s.d}</p></div>))}</div>
      </div>
    </section>
  );
}
export function Prose({ children }: { children: React.ReactNode }) {
  return <section className="bg-white"><div className="mx-auto max-w-3xl px-5 pb-24 pt-4 text-[17px] leading-8 text-ink/85 sm:px-8 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-medium [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6">{children}</div></section>;
}
