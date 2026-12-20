"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { FieldsSchema, type Field } from "@/lib/gemini";

interface Wf { id: string; name: string; description: string | null; fields: Field[]; line_items: boolean }
const PRESETS: Record<string, { name: string; line: boolean; fields: Field[] }> = {
  Invoice: { name: "Invoice", line: true, fields: [["vendor", "string"], ["invoice_number", "string"], ["invoice_date", "date"], ["due_date", "date"], ["currency", "string"], ["subtotal", "number"], ["tax", "number"], ["total", "number"]].map(([name, type]) => ({ name, type, description: "" }) as Field) },
  Receipt: { name: "Receipt", line: false, fields: [["merchant", "string"], ["date", "date"], ["total", "number"], ["payment_method", "string"]].map(([name, type]) => ({ name, type, description: "" }) as Field) },
  "Purchase order": { name: "Purchase order", line: true, fields: [["customer", "string"], ["po_number", "string"], ["order_date", "date"], ["delivery_date", "date"], ["total", "number"]].map(([name, type]) => ({ name, type, description: "" }) as Field) },
};
export function WorkflowManager({ initial, userId }: { initial: Wf[]; userId: string }) {
  const r = useRouter(); const [edit, setEdit] = useState<Partial<Wf> | null>(null); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const preset = (k: string) => setEdit({ name: PRESETS[k].name, fields: PRESETS[k].fields, line_items: PRESETS[k].line, description: "" });
  async function save() {
    if (!edit) return; setErr("");
    if (!edit.name?.trim()) return setErr("Give the workflow a name.");
    const fields = (edit.fields ?? []).filter((f) => f.name.trim()); const p = FieldsSchema.safeParse(fields);
    if (!p.success) return setErr("Add between 1 and 40 fields, each with a name.");
    setBusy(true); const sb = createClient();
    const row = { name: edit.name.trim(), description: edit.description ?? "", fields: p.data, line_items: !!edit.line_items };
    const { error } = edit.id ? await sb.from("schemas").update(row).eq("id", edit.id) : await sb.from("schemas").insert({ ...row, user_id: userId });
    setBusy(false); if (error) return setErr(error.message); setEdit(null); r.refresh();
  }
  async function del(id: string) { if (!confirm("Delete this workflow? Existing documents are kept.")) return; await createClient().from("schemas").delete().eq("id", id); r.refresh(); }
  const setF = (i: number, patch: Partial<Field>) => setEdit({ ...edit, fields: (edit!.fields ?? []).map((f, n) => (n === i ? { ...f, ...patch } : f)) });
  if (edit) return (
    <div className="card max-w-3xl space-y-5 p-8">
      <div><label className="label" htmlFor="wn">Workflow name</label><input id="wn" className="input" value={edit.name ?? ""} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></div>
      <div className="space-y-3"><div className="label">Fields to extract</div>
        {(edit.fields ?? []).map((f, i) => (
          <div key={i} className="grid gap-2 sm:grid-cols-[1.2fr_110px_1.6fr_40px]"><input aria-label="Field name" className="input" placeholder="field_name" value={f.name} onChange={(e) => setF(i, { name: e.target.value })} />
            <select aria-label="Type" className="input" value={f.type} onChange={(e) => setF(i, { type: e.target.value as Field["type"] })}>{["string", "number", "date", "boolean"].map((t) => <option key={t}>{t}</option>)}</select>
            <input aria-label="Description" className="input" placeholder="Hint for the model (optional)" value={f.description} onChange={(e) => setF(i, { description: e.target.value })} />
            <button aria-label="Remove field" onClick={() => setEdit({ ...edit, fields: (edit.fields ?? []).filter((_, n) => n !== i) })} className="text-ink-muted hover:text-red-600"><Trash2 size={18} /></button></div>))}
        <button onClick={() => setEdit({ ...edit, fields: [...(edit.fields ?? []), { name: "", type: "string", description: "" }] })} className="flex items-center gap-1.5 text-sm text-brand"><Plus size={16} />Add field</button></div>
      <label className="flex items-center gap-2.5"><input type="checkbox" checked={!!edit.line_items} onChange={(e) => setEdit({ ...edit, line_items: e.target.checked })} />Also extract line items (table rows)</label>
      {err && <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      <div className="flex gap-3"><button onClick={save} disabled={busy} className="btn-primary">{busy ? "Saving…" : "Save workflow"}</button><button onClick={() => setEdit(null)} className="btn-outline">Cancel</button></div>
    </div>);
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2"><button onClick={() => setEdit({ name: "", fields: [{ name: "", type: "string", description: "" }], line_items: false })} className="btn-primary">New workflow</button>
        {Object.keys(PRESETS).map((k) => <button key={k} onClick={() => preset(k)} className="btn-outline">From template: {k}</button>)}</div>
      {!initial.length ? <div className="card p-10 text-center text-ink-muted">No workflows yet. Start from a template above.</div> :
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{initial.map((w) => <div key={w.id} className="card p-6"><h3 className="text-xl font-medium">{w.name}</h3><p className="mt-1 text-sm text-ink-muted">{w.fields.length} fields{w.line_items ? " + line items" : ""}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">{w.fields.slice(0, 8).map((f) => <span key={f.name} className="rounded bg-paper px-2 py-1 font-mono text-xs">{f.name}</span>)}</div>
          <div className="mt-5 flex gap-4 text-sm"><button onClick={() => setEdit(w)} className="text-brand">Edit</button><button onClick={() => del(w.id)} className="text-red-700">Delete</button></div></div>)}</div>}
    </div>);
}
