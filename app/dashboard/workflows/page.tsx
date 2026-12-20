import { requireUser } from "@/lib/session";
import { PageTitle } from "@/components/app/ui";
import { WorkflowManager } from "@/components/app/WorkflowManager";
export default async function Page() {
  const { sb, user } = await requireUser();
  const { data } = await sb.from("schemas").select("*").order("created_at", { ascending: false });
  return (<><PageTitle t="Workflows" sub="Define the fields each type of document should produce." /><WorkflowManager initial={data ?? []} userId={user.id} /></>);
}
