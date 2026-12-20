import Link from "next/link";
import { FOOTER } from "@/lib/site";
import { Logo } from "./Header";

export function CtaBand({ title = "See it run on your documents.", sub = "From small finance teams to high-volume operations, ExtractEase turns paperwork into structured data so people can focus on what matters." }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-page px-5 py-20 text-center sm:px-8 lg:py-28">
        <h2 className="h-section mx-auto max-w-3xl">{title}</h2>
        <p className="lede mx-auto mt-5 max-w-2xl">{sub}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className="btn-primary px-7 py-4 text-base">Get started free →</Link>
          <Link href="/login" className="btn-outline px-7 py-4 text-base">Sign in</Link>
        </div>
        <p className="mt-3 text-sm text-ink-muted">50 free credits, no card required.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-page gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:px-12">
        <div>
          <div className="[&_a]:text-white"><Logo /></div>
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/65">The system of action for processes that start with unstructured documents.</p>
          <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] tracking-widest text-white/70">
            {["ENCRYPTED IN TRANSIT", "ROW-LEVEL SECURITY", "PRIVATE STORAGE"].map((b) => <span key={b} className="border border-white/25 px-2 py-1">{b}</span>)}
          </div>
        </div>
        {FOOTER.map((c) => (
          <div key={c.title}>
            <div className="eyebrow !text-white/50">{c.title}</div>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([l, h]) => <li key={l}><Link href={h} className="text-[15px] text-white/85 hover:text-white">{l}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-white/55 sm:px-8 lg:px-12">
          <span>© {new Date().getFullYear()} ExtractEase. All rights reserved.</span>
          <span className="flex gap-6"><Link href="/terms" className="hover:text-white">Terms of Service</Link><Link href="/privacy" className="hover:text-white">Privacy Policy</Link><Link href="/dpa" className="hover:text-white">DPA</Link></span>
        </div>
      </div>
    </footer>
  );
}
