import Link from "next/link";
import { requireUser } from "@/lib/session";
import { PageTitle, Empty, StatusPill } from "@/components/app/ui";
export default async function Page() {
  const { sb } = await requireUser();
  const { data } = await sb.from("documents").select("id,file_name,schema_name,status,created_at,credits_used").order("created_at", { ascending: false }).limit(200);
  return (<><PageTitle t="Documents" sub="Every document you have processed.">{<Link href="/dashboard/extract" className="btn-primary">Extract a document</Link>}</PageTitle>
    {!data?.length ? <Empty t="No documents yet" d="Processed documents and their extracted data appear here."><Link href="/dashboard/extract" className="btn-primary">Extract your first document</Link></Empty> :
      <div className="card overflow-x-auto"><table className="w-full min-w-[560px] text-left text-[15px]"><thead className="border-b border-line text-sm text-ink-muted"><tr><th className="p-4 font-medium">File</th><th className="p-4 font-medium">Workflow</th><th className="p-4 font-medium">Status</th><th className="p-4 font-medium">Date</th></tr></thead>
        <tbody className="divide-y divide-line">{data.map((d) => <tr key={d.id} className="hover:bg-paper/60"><td className="p-4"><Link href={`/dashboard/documents/${d.id}`} className="font-medium text-brand-dark hover:underline">{d.file_name}</Link></td><td className="p-4 text-ink-muted">{d.schema_name ?? "-"}</td><td className="p-4"><StatusPill s={d.status} /></td><td className="p-4 text-ink-muted">{new Date(d.created_at).toLocaleString()}</td></tr>)}</tbody></table></div>}</>);
}
