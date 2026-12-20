import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/marketing/Shell";
import { PageHero } from "@/components/marketing/Bits";
export const metadata: Metadata = { title: "Free AI tools" };
const T = [["Invoice to JSON", "Turn an invoice into structured fields."], ["Receipt to CSV", "Extract merchant, date and totals from receipts."], ["PO to JSON", "Read purchase orders including every line."], ["Bill of lading reader", "Pull shipment references and parties."], ["Form field extractor", "Define your own fields and extract them."], ["Image to table", "Capture tabular data from photos and scans."]];
export default function Tools() {
  return (
    <Shell>
      <PageHero eyebrow="Free AI tools" title="Try extraction on your own file, free." sub="Every new account includes 50 free credits. Pick a starting point and run a real document." cta={false} />
      <section className="bg-paper"><div className="mx-auto grid max-w-page gap-5 px-5 pb-24 pt-4 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12">
        {T.map(([t, d]) => <Link key={t} href="/signup" className="card p-8 transition-shadow hover:shadow-xl"><h3 className="text-2xl font-medium">{t}</h3><p className="mt-3 text-ink-muted">{d}</p><span className="mt-6 inline-block text-brand">Try it free →</span></Link>)}
      </div></section>
    </Shell>
  );
}
