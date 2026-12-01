import { getServerSession } from "next-auth";
import { nextAuthOptions } from "../api/auth/[...nextauth]/options";

export default async function Items() {
  const session = await getServerSession(nextAuthOptions)
  const user = session?.user
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items?userId=${user?.id}`)
  const items = await response.json()

  return (
    <div>
        <div>
          {items.map((item: any) => {
            return (
              <div key={item.id}>
                <h2>{item.name} {item.domain.name}</h2>
              </div>
            )
          })}
        </div>
    </div>
  );
}
