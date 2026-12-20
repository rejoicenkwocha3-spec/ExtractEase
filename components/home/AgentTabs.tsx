"use client";
import { useState } from "react";
import { Check, Plus } from "lucide-react";

const TABS = [
  { n: "Accounts Payable", tag: "6 seconds per invoice, not 6 minutes", rows: [["Kit's Catering", "$854", "Jun 6"], ["Staples", "$70.00", "Jun 9"], ["R. State", "$25,000", "Jun 12"], ["Sweetgreen", "$18.40", "Jun 14"]], src: ["Gmail", "ERP", "Sheets", "CSV"] },
  { n: "Reconciliation", tag: "Every line matched before you open the file", rows: [["Stmt line 114", "$1,240", "Matched"], ["Stmt line 115", "$310", "Matched"], ["Stmt line 116", "$89.99", "Exception"]], src: ["Bank", "ERP", "CSV"] },
  { n: "Order Management", tag: "Orders in, from any format", rows: [["PO-55231", "14 lines", "Ready"], ["PO-55232", "3 lines", "Ready"], ["PO-55233", "9 lines", "Review"]], src: ["Email", "PDF", "Upload"] },
  { n: "Cash Application", tag: "Cash applied the day it lands", rows: [["Remit 8801", "$4,200", "Applied"], ["Remit 8802", "$960", "Applied"]], src: ["Bank", "Email", "ERP"] },
  { n: "Supplier Onboarding", tag: "Supplier forms read, not chased", rows: [["W-9", "Verified", "Today"], ["Bank letter", "Verified", "Today"], ["Cert. of insurance", "Missing", "Flagged"]], src: ["Forms", "Email"] },
  { n: "Claims Processing", tag: "Most claims never need manual keying", rows: [["CLM-30077", "$185", "Extracted"], ["CLM-30078", "$2,410", "Review"]], src: ["PDF", "Scan", "Email"] },
];
const CHIPS = ["Month-End Close", "Contract Review", "Legal Intake", "Trade Deductions", "Proof of Delivery", "Freight Audit", "KYC Review", "Data Extraction"];

export function AgentTabs() {
  const [a, setA] = useState(0);
  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <h2 className="h-section max-w-3xl">AI agents work tirelessly,<br /><span className="text-ink/45">so your team doesn&apos;t have to.</span></h2>
        <p className="lede mt-8 max-w-2xl !text-ink/60">Edge cases undermine agent ROI. Deploy agents that accurately follow business rules, learn from every correction, and work transparently.</p>
        <div className="mt-14 flex flex-col gap-3 lg:h-[690px] lg:flex-row">
          {TABS.map((t, i) => {
            const on = i === a;
            return (
              <div key={t.n} onClick={() => setA(i)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setA(i)}
                className={`relative cursor-pointer overflow-hidden rounded-xl border p-6 transition-all duration-500 ${on ? "border-line bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,.25)] lg:flex-[3.2]" : "border-line/80 bg-paper hover:bg-white lg:flex-1"}`}>
                <div className="flex items-start justify-between gap-3">
                  <div><h3 className={`text-[22px] leading-tight ${on ? "font-medium" : ""}`}>{t.n}</h3><div className="mt-3 font-mono text-xs tracking-widest text-ink/50"><span className="text-brand">/</span> 0{i + 1}</div></div>
                  {on && <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand text-white"><Check size={18} /></span>}
                </div>
                {on ? (
                  <div className="animate-rise">
                    <p className="mt-6 text-xl">{t.tag}</p>
                    <div className="mt-8 space-y-3 rounded-xl bg-paper/70 p-4">
                      {t.rows.map((r) => (
                        <div key={r[0]} className="flex items-center justify-between rounded-lg border border-line bg-white px-5 py-4">
                          <div><div className="text-xs text-ink-muted">{r[0]}</div><div className="mt-1 text-2xl">{r[1]}</div></div>
                          <div className="text-xs text-ink-muted">{r[2]}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">{t.src.map((s) => <span key={s} className="rounded-md bg-brand-light px-3 py-1.5 text-sm text-brand-dark">{s}</span>)}</div>
                  </div>
                ) : <span className="absolute bottom-5 left-6 flex h-9 w-9 items-center justify-center rounded-md border border-line text-ink/60"><Plus size={16} /></span>}
              </div>
            );
          })}
        </div>
        <div className="mt-8 flex flex-wrap gap-2.5">{CHIPS.map((c) => <span key={c} className="rounded-full border border-ink/20 px-5 py-2.5 text-[15px]">{c}</span>)}</div>
        <p className="mt-4 pl-2 text-ink-muted">and all your other document-driven processes</p>
      </div>
    </section>
  );
}
