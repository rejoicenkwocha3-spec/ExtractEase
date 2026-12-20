import Link from "next/link";
const TILES = [
  { t: "Reconcile rate cards across borders.", s: "Rate Card Reconciliation", g: "from-[#1c2a3f] to-[#40506b]" },
  { t: "Verify requisitions against vendor quotes.", s: "PR-to-Quote Verification", g: "from-[#1d3557] to-[#3b6a8f]" },
  { t: "Get purchase orders processed faster.", s: "Hospital PO Processing", g: "from-[#2b3a67] to-[#7a6bd1]" },
  { t: "Handle vendor paperwork without chasing.", s: "Vendor Document Processing", g: "from-[#9a3d1f] to-[#e08a3c]" },
  { t: "Confirm orders the minute they arrive.", s: "Order Confirmation", g: "from-[#2a2a2e] to-[#5b4a3a]" },
  { t: "Turn months of tax paperwork into days.", s: "Excise Stamp Processing", g: "from-[#1d3b2c] to-[#52733a]" },
];
const WHAT = [["Per-field", "Every field returns a value or an explicit null"], ["100%", "Of runs logged to your usage ledger"], ["Never expire", "Credits you buy stay yours"]];
export function UseCases() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-page px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <h2 className="h-section">Unlock agent ROI by solving<br />your toughest challenges.</h2>
        <p className="lede mt-6 max-w-2xl !text-ink/60">From fast-growing teams to large operations, ExtractEase automates the processes that eat hours every week.</p>
        <div className="mt-12 grid border border-line sm:grid-cols-2 lg:grid-cols-3">
          {TILES.map((x) => (
            <Link href="/customers" key={x.s} className={`group relative flex h-[325px] flex-col justify-end border border-line bg-gradient-to-br ${x.g} p-8 text-white`}>
              <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/0" />
              <h3 className="relative text-[24px] font-medium leading-tight">{x.t}</h3><p className="relative mt-2 text-white/75">Automated {x.s}</p>
            </Link>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-baseline gap-x-14 gap-y-6">
          <span className="text-2xl">What you get with ExtractEase</span>
          {WHAT.map(([a, b]) => <span key={a} className="flex items-baseline gap-3"><span className="text-5xl text-brand">{a}</span><span className="max-w-[16rem] text-ink-muted">{b}</span></span>)}
        </div>
      </div>
    </section>
  );
}
