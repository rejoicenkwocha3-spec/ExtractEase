import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/session";
import { PageTitle, StatusPill } from "@/components/app/ui";
import { ResultEditor } from "@/components/app/ResultEditor";
import { DeleteDoc } from "@/components/app/DeleteDoc";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const { sb } = await requireUser();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data: d } = await sb.from("documents").select("*").eq("id", id).maybeSingle(); if (!d) notFound();
  let url: string | null = null;
  if (d.storage_path) { const { data } = await sb.storage.from("documents").createSignedUrl(d.storage_path, 600); url = data?.signedUrl ?? null; }
  return (
    <>
      <Link href="/dashboard/documents" className="text-sm text-brand">← All documents</Link>
      <div className="mt-3"><PageTitle t={d.file_name} sub={`${d.schema_name ?? "No workflow"} · ${new Date(d.created_at).toLocaleString()}${d.model ? ` · ${d.model}` : ""}`}><div className="flex items-center gap-3"><StatusPill s={d.status} />{url && <a href={url} target="_blank" rel="noreferrer" className="btn-outline !py-2">View original</a>}<DeleteDoc id={d.id} path={d.storage_path} /></div></PageTitle></div>
      {d.status === "failed" && <div role="alert" className="mb-6 rounded-xl border border-red-200 bg-red-50 p-5 text-red-800"><b>Extraction failed.</b> {d.error} No credit was charged.</div>}
      {d.status === "processing" && <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-amber-900">This document is still processing or the run was interrupted. No credit was charged.</div>}
      {d.result && <ResultEditor id={d.id} name={d.file_name} initial={d.result} />}
    </>
  );
}
