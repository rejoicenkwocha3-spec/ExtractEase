const ITEMS = [
  { eyebrow: "01 · AUTONOMY", t: "Confidence scores decide autonomy", d: "Confidence scores decide when the agent acts on its own and when it asks a human.",
    v: (<div className="space-y-3"><div className="rounded-lg border border-line bg-white p-4 text-sm">“ProPEX 3/4 inch” matches two product codes. Which one should I use?</div><div className="flex gap-2 text-sm"><span className="rounded-md bg-brand px-3 py-1.5 text-white">PX-34-A</span><span className="rounded-md border border-line bg-white px-3 py-1.5">PX-34-B</span></div></div>) },
  { eyebrow: "02 · LEARNING", t: "Learning from every interaction", d: "Every human correction on an exception or approval is learned from, so your agents get more autonomous over time.",
    v: (<div className="space-y-3 text-sm"><div className="flex items-center justify-between rounded-lg border border-line bg-white p-4"><span>Exception · requires human review</span><span className="h-2.5 w-2.5 rounded-full bg-amber-500" /></div><div className="flex items-center justify-between rounded-lg border border-line bg-white p-4"><span>Exception · agent clears it</span><span className="h-2.5 w-2.5 rounded-full bg-[#12A150]" /></div></div>) },
  { eyebrow: "03 · SELF-CORRECTION", t: "Self-corrections surfaced autonomously", d: "Conflicts are rarely obvious until the right edge case exposes them. ExtractEase surfaces undetected issues and proposes fixes.",
    v: (<div className="space-y-3 text-sm"><div className="rounded-lg border border-line bg-white p-4">Net-60 terms were granted 20 times this quarter for logistics vendors, each by hand.</div><div className="rounded-lg border border-brand/40 bg-brand-light p-4 text-brand-dark">Suggested rule: make Net-60 the default for logistics vendors above $10k.</div></div>) },
];
export function Loops() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <h2 className="h-section">Self-learning <span className="text-brand">loops</span></h2>
        <p className="lede mt-6 max-w-2xl !text-ink/60">Agent loops ensure the share of work your agents close on their own keeps rising with every run.</p>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {ITEMS.map((i) => (
            <div key={i.t} className="card flex flex-col p-7">
              <div className="eyebrow">{i.eyebrow}</div>
              <h3 className="mt-4 text-[26px] font-medium leading-tight">{i.t}</h3>
              <p className="mt-3 text-ink-muted">{i.d}</p>
              <div className="mt-8 flex-1 rounded-xl bg-paper p-5">{i.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
