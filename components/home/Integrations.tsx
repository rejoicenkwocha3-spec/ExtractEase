const ROWS = [
  ["ERP & finance systems", ["SAP", "Oracle", "NetSuite", "QuickBooks"]],
  ["Procurement & contracts", ["Ariba", "Coupa", "Jaggaer"]],
  ["Order & revenue", ["Salesforce", "HubSpot", "Shopify"]],
  ["Supply chain & logistics", ["FedEx", "UPS", "DHL"]],
  ["Healthcare RCM", ["Epic", "Cerner"]],
  ["Email, docs & storage", ["Gmail", "Outlook", "Drive"]],
  ["Support & workflow", ["Zendesk", "Intercom", "Slack"]],
  ["Data & automation", ["Snowflake", "Databricks", "BigQuery"]],
];
export function Integrations() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <h2 className="h-section">Works where you live. Lives where you work.</h2>
        <p className="lede mt-6 max-w-3xl !text-ink/60">Export structured JSON and CSV, or call the REST API, to feed the systems you already run. Native connectors are on the roadmap; today every system below can ingest ExtractEase output through its standard import tools.</p>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[360px_1fr]">
          <svg viewBox="0 0 300 300" className="mx-auto hidden w-full max-w-[320px] lg:block" aria-hidden>
            {[0, 1, 2].map((a) => [0, 1, 2].map((b) => <rect key={`${a}${b}`} x={40 + a * 70 + b * 18} y={170 - b * 60 + a * 18} width="52" height="52" fill="none" stroke="#546FFF" strokeOpacity=".3" />))}
            {[[80, 100], [150, 160], [200, 90], [120, 220], [220, 200]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" fill="#546FFF" opacity={0.4 + i * 0.1} />)}
          </svg>
          <div className="space-y-3">
            {ROWS.map(([cat, logos], i) => (
              <div key={cat as string} className={`flex flex-col rounded-lg bg-paper sm:flex-row sm:items-center ${["", "lg:ml-3.5", "lg:ml-7", "lg:ml-[42px]", "lg:ml-14"][Math.min(i, 4)]}`}>
                <div className="shrink-0 px-6 pb-2 pt-5 text-lg sm:w-[240px] sm:py-6">{cat as string}</div>
                <div className="flex flex-1 flex-wrap divide-x divide-line pb-1 sm:pb-0">{(logos as string[]).map((l) => <span key={l} className="px-6 py-4 font-medium text-ink/55 sm:py-6">{l}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
