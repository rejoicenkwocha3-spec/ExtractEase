const CARDS = [
  { t: "Returns policy", k: "POLICY CONTEXT", q: "What is allowed?", a: "30 days, so exceptions need a manager.", c: "#4a9de0" },
  { t: "ERP order record", k: "SYSTEM-OF-RECORD CONTEXT", q: "What did they buy?", a: "SO-4471 is the enterprise agreement, dated 62 days ago.", c: "#9bb3c9" },
  { t: "Return history", k: "COMPUTED CONTEXT", q: "How often is this?", a: "There were 3 returns this quarter, $84K in total.", c: "#1b3a5c", hi: true },
  { t: "Call notes & email", k: "CONVERSATION CONTEXT", q: "What was promised?", a: "Rep agreed an exception on 4 Aug.", c: "#131315" },
  { t: "Exception SOP", k: "SOP CONTEXT", q: "Who approves, in what order?", a: "Support lead → finance, logged on the order.", c: "#e5322d" },
];
const U = "underline decoration-2 underline-offset-[6px]";
export function ContextGraph() {
  return (
    <section className="bg-paper">
      <div className="mx-auto grid max-w-page gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28">
        <div>
          <h2 className="h-section !text-navy">Help agents solve the most complex problems with <span className="text-trail">rules in context.</span></h2>
          <p className="mt-12 text-2xl leading-[1.75] sm:text-[30px]">
            A customer sends an email asking to <span className={`${U} decoration-[#1b3a5c]/70`}>return an order past the 30-day window</span>, bought under <span className={`${U} decoration-[#4a9de0]`}>an enterprise agreement</span>, after <span className={`${U} decoration-[#1b3a5c]/70`}>three prior returns this quarter</span>, and <span className={`${U} decoration-[#131315]`}>their rep promised an exception on a call</span>. <span className={`${U} decoration-trail`}>Do we accept it?</span>
          </p>
          <p className="mt-14 max-w-xl text-[17px] leading-relaxed text-ink-muted">One single email can need five kinds of context, each owned by a different team. The returns policy doesn&apos;t know the call, the ERP doesn&apos;t know the agreement. Rulebook holds every rule, cited to the document it came from.</p>
          <a href="/products/rulebook" className="mt-8 inline-block font-medium text-[#1b5f8c]">How Rulebook works →</a>
        </div>
        <div className="space-y-4">
          {CARDS.map((c) => (
            <div key={c.t} style={{ borderLeftColor: c.c }} className={`rounded-lg border border-line border-l-4 p-6 ${c.hi ? "bg-[#d9e0e8]" : "bg-white"}`}>
              <h3 className="text-2xl font-medium">{c.t}</h3>
              <p className="mt-3 font-mono text-[13px]"><b style={{ color: c.c === "#131315" ? "#131315" : c.c }} className="tracking-widest">{c.k}</b> <span className="mx-1 text-ink-muted">→ {c.q}</span></p>
              <p className="mt-3 text-lg">{c.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
