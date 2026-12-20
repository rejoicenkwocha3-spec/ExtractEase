import { requireUser } from "@/lib/session";
import { PageTitle } from "@/components/app/ui";
import { ProfileForm } from "@/components/app/ProfileForm";
export default async function Page() {
  const { user, profile } = await requireUser();
  return (<><PageTitle t="Settings" sub="Manage your account." /><ProfileForm id={user.id} email={user.email ?? ""} name={profile.full_name ?? ""} company={profile.company ?? ""} /></>);
}
