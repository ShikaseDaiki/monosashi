import { getServerSession } from "next-auth";
import { nextAuthOptions } from "../api/auth/[...nextauth]/options";

export default async function Items() {
  const session = await getServerSession(nextAuthOptions)
  const user = session?.user
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/domains?userId=${user?.id}`)
  const domains = await response.json()
  console.log(domains)

  return (
    <div>
        <div>
          { domains.map((domain: Domain) => {
            return (
              <section key={domain.id}>
                <div key={domain.id}>
                  <h2>{domain.name}</h2>
                  <ul className="list-disc list-inside">
                    { domain.items.map((item: Item) => (
                      <li key={item.id}>{item.name}</li>
                    )) }
                  </ul>
                </div>
              </section>
            )
          }) }
        </div>
    </div>
  );
}
