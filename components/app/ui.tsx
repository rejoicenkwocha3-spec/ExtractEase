export const PageTitle = ({ t, sub, children }: { t: string; sub?: string; children?: React.ReactNode }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-medium tracking-tight">{t}</h1>{sub && <p className="mt-1.5 text-ink-muted">{sub}</p>}</div>{children}</div>);
export const Empty = ({ t, d, children }: { t: string; d: string; children?: React.ReactNode }) => (
  <div className="card p-12 text-center"><h3 className="text-xl font-medium">{t}</h3><p className="mx-auto mt-2 max-w-md text-ink-muted">{d}</p><div className="mt-6">{children}</div></div>);
export const StatusPill = ({ s }: { s: string }) => (
  <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${s === "completed" ? "bg-green-100 text-green-800" : s === "failed" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800"}`}>{s}</span>);
