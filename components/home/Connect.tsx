import { Plug, ShieldCheck, Rocket } from "lucide-react";
const ITEMS = [
  { i: Plug, t: "Connect your agent platform", d: "Use ExtractEase through a REST API, or run documents directly in the app. Go live in weeks, not quarters." },
  { i: ShieldCheck, t: "Everything remains audit-ready", d: "Every extraction is stored with its source file, model and timestamp. Every credit spent is in your usage ledger." },
  { i: Rocket, t: "Live in weeks, not quarters", d: "Start with a schema and a handful of documents today. Add workflows as the first one proves out." },
];
export function Connect() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <h2 className="h-section max-w-3xl">Agents running in production, <span className="text-brand">not in demos.</span></h2>
        <div className="mt-14 grid gap-px overflow-hidden border border-line bg-line lg:grid-cols-3">
          {ITEMS.map(({ i: I, t, d }) => (
            <div key={t} className="bg-white p-9"><I className="text-brand" size={30} strokeWidth={1.5} /><h3 className="mt-8 text-2xl font-medium">{t}</h3><p className="mt-3 text-ink-muted">{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
