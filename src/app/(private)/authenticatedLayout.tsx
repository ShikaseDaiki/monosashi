import { getServerSession } from "next-auth";
import SideMenu from "../components/SideMenu";
import { nextAuthOptions } from "../api/auth/[...nextauth]/options";
import { redirect } from "next/navigation";

export default async function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(nextAuthOptions);
  if (!session) {
    redirect("/login");
  }
  return (
    <div className="flex">
      <SideMenu />
      <main className="w-full mt-8">{children}</main>
    </div>
  );
}
