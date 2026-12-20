"use client";
import { useState } from "react";

const STEPS = [
  { t: "Import your documentation", d: "Drop in the SOP, policy docs and other documentation of your business processes. A PDF or DOCX upload, or simply a set of instructions." },
  { t: "Parsed into a rulebook", d: "ExtractEase pulls out rules and organises them into a rulebook. Every business rule is traceable to its source, giving your agents a consistent, auditable source of truth." },
  { t: "Review, approve, run", d: "ExtractEase outlines the agent's role and tools, then builds it. Agents run on the rulebook and decide strictly from the rules you approved." },
];
const RULES = [
  { src: "SOP · PAGE 15", q: "“…the deductible is applied before any payable amount is calculated…”", r: ["Apply the ", "deductible first", ", then compute the payout."] },
  { src: "SLACK · #CLAIMS-DESK", q: "“hurricane-season FL claims, skip the inspection if photos are timestamped within 48h”", r: ["Skip inspection when photos are ", "within 48 h", " of the event."] },
  { src: "EMAIL · CLAIMS LEAD", q: "“nothing over $50k should ever go out without two sign-offs”", r: ["Route claims over $50,000 to ", "two reviewers", "."] },
];
export function Rulebook() {
  const [s, setS] = useState(1);
  const [done, setDone] = useState<Record<number, string>>({});
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-page border-t border-line px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="h-section"><span className="text-trail">Rulebook:</span> Context for Agents</h2>
            <p className="lede mt-6 max-w-xl !text-ink/60">Rulebook converts your policies, procedures, systems and institutional knowledge into a governed rule set for AI.</p>
            <div className="mt-12 space-y-5">
              {RULES.map((x, i) => (
                <div key={i} className="grid items-center gap-3 sm:grid-cols-[1fr_28px_1.15fr]">
                  <div className="rounded-xl border border-line bg-paper p-5"><div className="font-mono text-[11px] tracking-widest text-ink/45">{x.src}</div><p className="mt-2 text-sm italic text-ink/55">{x.q}</p></div>
                  <span className="hidden text-2xl text-ink/40 sm:block">→</span>
                  <div className={`rounded-xl border p-5 transition-colors ${done[i] === "Approved" ? "border-[#12A150] bg-[#f0fbf4]" : done[i] === "Rejected" ? "border-trail/50 bg-[#fff4f3]" : "border-line bg-paper"}`}>
                    <div className="font-mono text-[11px] tracking-widest text-brand">EXTRACTED RULE</div>
                    <p className="mt-2 text-[15px]">{x.r[0]}<mark className="bg-brand-light px-1 text-brand-dark">{x.r[1]}</mark>{x.r[2]}</p>
                    <div className="mt-3 flex gap-2 text-xs">
                      <button onClick={() => setDone({ ...done, [i]: "Approved" })} className="rounded-full bg-white px-3 py-1.5 text-brand hover:bg-brand-light">Approve</button>
                      <button className="rounded-full bg-white px-3 py-1.5 text-ink-muted">Edit</button>
                      <button onClick={() => setDone({ ...done, [i]: "Rejected" })} className="rounded-full bg-white px-3 py-1.5 text-trail hover:bg-red-50">Reject</button>
                      {done[i] && <span className="ml-auto self-center text-ink-muted">{done[i]}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="self-center">
            {STEPS.map((x, i) => (
              <button key={x.t} onClick={() => setS(i)} className={`block w-full border-b border-ink/20 py-8 text-left transition-opacity first:pt-0 ${s === i ? "" : "opacity-40 hover:opacity-70"}`}>
                <div className="flex gap-5"><span className="mt-1.5 font-mono text-sm text-brand">0{i + 1}</span>
                  <div><h3 className="text-2xl font-medium sm:text-[28px]">{x.t}</h3>{s === i && <p className="animate-rise mt-4 text-lg leading-relaxed text-ink/75">{x.d}</p>}</div></div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
