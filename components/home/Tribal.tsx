export function Tribal() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <h2 className="h-section">Decisions &amp; <span className="text-brand">tribal knowledge</span></h2>
        <p className="lede mt-6 max-w-3xl !text-ink/60">A lot of context on business processes is tribal, passed down through precedents and internal conversations. ExtractEase helps you capture it as rules your agents can follow.</p>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          <div className="card p-7">
            <div className="eyebrow">Source</div>
            <p className="mt-4 text-lg italic text-ink/75">“For hurricane-season claims in Florida, skip the in-person inspection if damage photos are timestamped within 48 hours of the event.”</p>
            <p className="mt-6 text-sm text-ink-muted">Paste notes from chats, calls and emails, the places where unwritten rules live, and turn them into reviewable rules.</p>
          </div>
          <div className="card p-7">
            <div className="eyebrow">Tribal rules encoded as exceptions</div>
            <p className="mt-4 text-[17px] text-ink/80">Tribal knowledge is distilled into explicit rules and stored as exception nodes, so agents handle edge cases with business context.</p>
            <div className="mt-6 space-y-2 font-mono text-xs"><div className="rounded bg-paper p-3">Conditional · if photos on file</div><div className="rounded bg-paper p-3">Negative · not after lapse</div><div className="rounded bg-paper p-3">Precedence · deductible first</div><div className="rounded bg-paper p-3">Implicit · file within 30 days</div></div>
          </div>
          <div className="card p-7">
            <div className="eyebrow">Past decisions encoded as precedents</div>
            <p className="mt-4 text-[17px] text-ink/80">Every past decision is logged with its context and cited as precedent, so similar cases are decided the same way.</p>
            <div className="mt-6 rounded-lg bg-paper p-4 text-sm leading-relaxed"><b>Initech</b>, renewing in 5 days, asks for 20% off its $300k renewal. <span className="text-brand-dark">Approved under the retention exception, citing a prior precedent.</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
