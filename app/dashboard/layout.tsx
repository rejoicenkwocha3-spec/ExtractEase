import { requireUser } from "@/lib/session";
import { SideNav } from "@/components/app/SideNav";
export const metadata = { title: "Dashboard", robots: { index: false } };
export const dynamic = "force-dynamic";
export default async function Layout({ children }: { children: React.ReactNode }) {
  const { user, profile } = await requireUser();
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <SideNav email={user.email ?? ""} plan={profile.plan} credits={profile.credits} />
      <div className="min-w-0 flex-1 px-5 py-8 sm:px-10 sm:py-10">{children}</div>
    </div>
  );
}
