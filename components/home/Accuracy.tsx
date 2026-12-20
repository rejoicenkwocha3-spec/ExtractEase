export function Accuracy() {
  return (
    <section className="bg-[#0b1020] text-white">
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-28 [&>*]:min-w-0">
        <div>
          <div className="eyebrow !text-brand-soft">Extraction you can verify</div>
          <h2 className="h-section mt-5">Wrong inputs break everything downstream.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">ExtractEase reads each document against the schema you define. Values come back typed and validated, and anything absent is returned as null instead of a guess, so the rest of your pipeline stays safe to automate.</p>
        </div>
        <div className="rounded-xl border border-white/15 bg-white/5 p-6 font-mono text-[13px] leading-relaxed text-white/85">
          <div className="mb-3 text-white/40">// structured output</div>
          <pre className="overflow-x-auto">{`{
  "vendor": "Northwind Supplies",
  "invoice_date": "2026-05-14",
  "total": 4820,
  "po_number": null,
  "line_items": [
    { "description": "Toner", "quantity": 6,
      "unit_price": 82.5, "amount": 495 }
  ]
}`}</pre>
        </div>
      </div>
    </section>
  );
}
