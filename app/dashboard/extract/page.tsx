import { requireUser } from "@/lib/session";
import { PageTitle } from "@/components/app/ui";
import { Extractor } from "@/components/app/Extractor";
export default async function Page() {
  const { sb } = await requireUser();
  const { data } = await sb.from("schemas").select("id,name").order("created_at", { ascending: false });
  return (<><PageTitle t="Extract" sub="Upload a document and pull your fields out of it." /><Extractor schemas={data ?? []} /></>);
}
