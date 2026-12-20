import { Lock, UserPlus, FileText, Database, Globe, UserCheck, KeyRound, Gauge } from "lucide-react";
const ITEMS = [
  { i: Lock, t: "Private by default", d: "Every record is isolated per account with row-level security. No one else can read your data.", live: true },
  { i: UserPlus, t: "SSO & SCIM", d: "SAML and SCIM provisioning for larger teams.", live: false },
  { i: FileText, t: "Usage ledger", d: "Every extraction and credit movement is recorded against your account.", live: true },
  { i: Database, t: "Private storage", d: "Uploaded files live in a private bucket, scoped to your user folder.", live: true },
  { i: Globe, t: "Data residency", d: "Pin processing to a chosen region. Available on request.", live: false },
  { i: UserCheck, t: "Human-in-the-loop", d: "Review and correct every extracted value before you export it.", live: true },
  { i: KeyRound, t: "Encryption", d: "TLS in transit and encryption at rest, provided by our database and storage platform.", live: true },
  { i: Gauge, t: "Credit limits", d: "Usage is capped by your plan's credits. No surprise bills.", live: true },
];
export function Security() {
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="eyebrow flex items-center gap-2">Enterprise security</div>
        <h2 className="h-section mt-4 max-w-3xl">Built for how modern teams work.</h2>
        <p className="lede mt-6 max-w-3xl !text-ink/60">Security is part of the product, not bolted on. Items marked Roadmap are planned and not yet available.</p>
        <div className="mt-12 grid border border-line bg-white sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map(({ i: I, t, d, live }) => (
            <div key={t} className="relative border border-line p-8"><I size={34} strokeWidth={1.3} />
              {!live && <span className="absolute right-4 top-4 rounded-full bg-paper px-2.5 py-1 font-mono text-[10px] tracking-widest text-ink-muted">ROADMAP</span>}
              <h3 className="mt-8 text-xl font-medium">{t}</h3><p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
