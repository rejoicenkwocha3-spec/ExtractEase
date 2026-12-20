import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function HeroGraph() {
  const nodes = [[70, 60], [330, 40], [420, 190], [90, 250], [250, 330], [470, 330]];
  return (
    <svg viewBox="0 0 520 380" className="h-full w-full" aria-hidden>
      {nodes.map(([x, y], i) => <line key={i} x1="250" y1="190" x2={x} y2={y} stroke="#546FFF" strokeOpacity={i % 2 ? 0.18 : 0.45} strokeWidth="1.5" className="dash-line" />)}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 7 : 9} fill={i % 2 ? "#fff" : "#546FFF"} stroke="#546FFF" strokeOpacity=".5" strokeWidth="2" />)}
      <g className="animate-floaty"><rect x="205" y="170" width="90" height="42" rx="21" fill="#171727" /><circle cx="236" cy="191" r="5" fill="#fff" /><circle cx="264" cy="191" r="5" fill="#fff" /></g>
    </svg>
  );
}

export function Hero() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-page items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.7fr_1fr] lg:px-12 lg:py-28">
        <div className="animate-rise">
          <h1 className="h-display">Turn your business<br />processes <span className="text-brand">into AI agents</span></h1>
          <p className="mt-9 max-w-2xl text-xl leading-relaxed sm:text-[26px] sm:leading-[1.45]">
            ExtractEase converts your documents, rules and workflows into AI agents that read, extract and route the work your team does by hand.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/signup" className="btn-primary px-8 py-4 text-xl">Get started <ArrowRight size={18} /></Link>
            <Link href="/login" className="btn-outline px-8 py-4 text-xl">Sign in</Link>
          </div>
          <p className="mt-3 text-[15px] text-ink-muted">50 free credits, no card required.</p>
        </div>
        <div className="hidden h-[380px] lg:block"><HeroGraph /></div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto max-w-page px-5 py-8 text-center sm:px-8">
          <p className="text-[15px] text-ink-muted">Built for <b className="text-ink">finance, operations, logistics and healthcare</b> teams that run on documents</p>
          <div className="mt-5 flex flex-wrap justify-center gap-x-10 gap-y-2 text-lg font-medium text-ink/55">
            {["Invoices", "Purchase orders", "Bills of lading", "Receipts", "Claims", "Contracts"].map((x) => <span key={x}>{x}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
