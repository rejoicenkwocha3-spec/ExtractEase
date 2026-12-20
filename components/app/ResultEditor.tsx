"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type V = string | number | boolean | null | Record<string, unknown>[];
export function ResultEditor({ id, name, initial }: { id: string; name: string; initial: Record<string, V> }) {
  const r = useRouter(); const [data, setData] = useState(initial); const [saved, setSaved] = useState(""); const [busy, setBusy] = useState(false);
  const scalar = Object.entries(data).filter(([, v]) => !Array.isArray(v)); const lines = (data.line_items as Record<string, unknown>[] | undefined) ?? [];
  async function save() {
    setBusy(true); const { error } = await createClient().from("documents").update({ result: data }).eq("id", id);
    setSaved(error ? "Could not save." : "Saved."); setBusy(false); r.refresh();
  }
  const dl = (content: string, type: string, ext: string) => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([content], { type })); a.download = `${name.replace(/\.[^.]+$/, "")}.${ext}`; a.click(); URL.revokeObjectURL(a.href); };
  const esc = (v: unknown) => { const s = v == null ? "" : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const csv = () => {
    let out = scalar.map(([k]) => esc(k)).join(",") + "\n" + scalar.map(([, v]) => esc(v)).join(",") + "\n";
    if (lines.length) { const cols = Object.keys(lines[0]); out += "\n" + cols.join(",") + "\n" + lines.map((l) => cols.map((c) => esc(l[c])).join(",")).join("\n") + "\n"; }
    dl(out, "text/csv", "csv");
  };
  return (
    <div className="card p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-medium">Extracted data</h2>
        <div className="flex flex-wrap gap-2"><button onClick={() => dl(JSON.stringify(data, null, 2), "application/json", "json")} className="btn-outline !py-2">Export JSON</button><button onClick={csv} className="btn-outline !py-2">Export CSV</button><button onClick={save} disabled={busy} className="btn-primary !py-2">{busy ? "Saving…" : "Save corrections"}</button></div></div>
      {saved && <p role="status" className="mt-3 text-sm text-ink-muted">{saved}</p>}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{scalar.map(([k, v]) => (
        <div key={k}><label className="label" htmlFor={k}>{k}{v === null && <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[11px] text-amber-800">not found: review</span>}</label>
          <input id={k} className="input" value={v === null ? "" : String(v)} placeholder="null" onChange={(e) => setData({ ...data, [k]: typeof v === "number" && e.target.value !== "" && !isNaN(Number(e.target.value)) ? Number(e.target.value) : e.target.value === "" ? null : e.target.value })} /></div>))}</div>
      {lines.length > 0 && <div className="mt-8"><h3 className="mb-3 font-medium">Line items ({lines.length})</h3><div className="overflow-x-auto rounded-lg border border-line"><table className="w-full text-left text-sm"><thead className="bg-paper text-ink-muted"><tr>{Object.keys(lines[0]).map((c) => <th key={c} className="p-3 font-medium">{c}</th>)}</tr></thead><tbody className="divide-y divide-line">{lines.map((l, i) => <tr key={i}>{Object.keys(lines[0]).map((c) => <td key={c} className="p-3">{String(l[c] ?? "")}</td>)}</tr>)}</tbody></table></div></div>}
    </div>
  );
}
