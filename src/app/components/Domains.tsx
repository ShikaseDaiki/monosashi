import { getServerSession } from "next-auth";
import { nextAuthOptions } from "../api/auth/[...nextauth]/options";
import Item from "./Item";

export default async function Domains() {
  const session = await getServerSession(nextAuthOptions);
  const user = session?.user;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/domains?userId=${user?.id}`,
  );
  const domains = await response.json();

  const getDomainPosition = (domain: Domain) => {
    const row = domain.verticalAxisOption.isPositive ? 1 : 2;
    const column = domain.horizontalAxisOption.isPositive ? 2 : 1;
    return {
      gridRow: row,
      gridColumn: column,
    };
  };

  return (
    <div className="flex justify-center">
      <div className="grid grid-cols-2 grid-rows-2 w-4/5">
        {domains.map((domain: Domain) => {
          return (
            <section
              key={domain.id}
              style={getDomainPosition(domain)}
              className="border p-4"
            >
              <div key={domain.id}>
                <h2 className="text-center">{domain.name}</h2>
                <div className="flex gap-2">
                  {domain.items.map((item: Item) => (
                    <Item key={item.id} item={item} />
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
