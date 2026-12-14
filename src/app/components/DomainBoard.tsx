import { getServerSession } from "next-auth";
import { nextAuthOptions } from "../api/auth/[...nextauth]/options";
import DomainGrid from "./DomainGrid";

export default async function DomainBoard() {
  const session = await getServerSession(nextAuthOptions);
  const user = session?.user;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/domains?userId=${user?.id}`,
  );
  const domains = await response.json();

  return (
    <div className="flex justify-center">
      <DomainGrid domains={domains} userId={user?.id} />
    </div>
  );
}
