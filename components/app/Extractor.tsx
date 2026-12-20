"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UploadCloud } from "lucide-react";

export function Extractor({ schemas }: { schemas: { id: string; name: string }[] }) {
  const r = useRouter();
  const [sid, setSid] = useState(schemas[0]?.id ?? ""); const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [drag, setDrag] = useState(false);
  async function run(e: React.FormEvent) {
    e.preventDefault(); if (!file) return; setBusy(true); setErr("");
    const fd = new FormData(); fd.set("file", file); fd.set("schema_id", sid);
    try {
      const res = await fetch("/api/extract", { method: "POST", body: fd });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) { setErr(j.error || "Extraction failed."); if (j.id) r.refresh(); return; }
      r.push(`/dashboard/documents/${j.id}`); r.refresh();
    } catch { setErr("Network error. Please try again."); } finally { setBusy(false); }
  }
  if (!schemas.length) return <div className="card p-10 text-center"><p className="text-lg">You need a workflow before you can extract.</p><Link href="/dashboard/workflows" className="btn-primary mt-5">Create a workflow</Link></div>;
  return (
    <form onSubmit={run} className="card max-w-2xl space-y-6 p-8">
      <div><label className="label" htmlFor="wf">Workflow</label><select id="wf" className="input" value={sid} onChange={(e) => setSid(e.target.value)}>{schemas.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
      <label onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); setFile(e.dataTransfer.files[0] ?? null); }}
        className={`flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed p-12 text-center ${drag ? "border-brand bg-brand-light" : "border-ink/20 hover:border-brand"}`}>
        <UploadCloud size={36} className="text-brand" /><span className="mt-3 font-medium">{file ? file.name : "Drop a document here or click to browse"}</span><span className="mt-1 text-sm text-ink-muted">PDF, PNG, JPG or WebP · up to 10 MB</span>
        <input type="file" className="sr-only" accept="application/pdf,image/png,image/jpeg,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
      </label>
      {err && <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      <button disabled={!file || busy} className="btn-primary w-full py-3.5 disabled:opacity-50">{busy ? "Extracting… this can take up to a minute" : "Extract (1 credit)"}</button>
    </form>
  );
}
