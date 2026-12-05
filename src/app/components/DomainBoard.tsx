import { getServerSession } from "next-auth";
import { nextAuthOptions } from "../api/auth/[...nextauth]/options";
import DomainQuadrant from "./DomainQuadrant";

export default async function DomainBoard() {
  const session = await getServerSession(nextAuthOptions);
  const user = session?.user;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/domains?userId=${user?.id}`,
  );
  const domains = await response.json();

  return (
    <div className="flex justify-center">
      <div className="grid grid-cols-2 grid-rows-2 w-4/5">
        {domains.map((domain: Domain) => (
          <DomainQuadrant key={domain.id} domain={domain} />
        ))}
      </div>
    </div>
  );
}
