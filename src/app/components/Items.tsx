import { getServerSession } from "next-auth";
import { nextAuthOptions } from "../api/auth/[...nextauth]/options";
import { AXIS_OPTIONS } from "../constants/domain";

export default async function Items() {
  const session = await getServerSession(nextAuthOptions)
  const user = session?.user
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/items?userId=${user?.id}`)
  const items = await response.json()

  const domains = {
    importantAndLoved: items.filter(
      (item) =>
        item.domain.verticalAxisOptionId === AXIS_OPTIONS.LIKED &&
        item.domain.horizontalAxisOptionId === AXIS_OPTIONS.NECESSARY
    ),
  
    importantAndIndifferent: items.filter(
      (item) =>
        item.domain.verticalAxisOptionId === AXIS_OPTIONS.INDIFFERENT &&
        item.domain.horizontalAxisOptionId === AXIS_OPTIONS.NECESSARY
    ),
  
    unnecessaryAndLoved: items.filter(
      (item) =>
        item.domain.verticalAxisOptionId === AXIS_OPTIONS.LIKED &&
        item.domain.horizontalAxisOptionId === AXIS_OPTIONS.UNNECESSARY
    ),
  
    unnecessaryAndIndifferent: items.filter(
      (item) =>
        item.domain.verticalAxisOptionId === AXIS_OPTIONS.INDIFFERENT &&
        item.domain.horizontalAxisOptionId === AXIS_OPTIONS.UNNECESSARY
    ),
  };

  const DOMAIN_LABELS = {
    importantAndLoved: "必要 × 好き",
    importantAndIndifferent: "必要 × 無関心",
    unnecessaryAndLoved: "不要 × 好き",
    unnecessaryAndIndifferent: "不要 × 無関心",
  } as const;

  return (
    <div>
        <div>
          { Object.entries(domains).map(([domainKey, items]) => (
            <section key={domainKey}>
              <div key={domainKey}>
                <h2>
                  { DOMAIN_LABELS[domainKey as keyof typeof DOMAIN_LABELS] }
                </h2>
                <ul className="list-disc list-inside">
                { items.map((item) => (
                  <li key={item.id}>{item.name}</li>
                )) }
                </ul>
              </div>
            </section>
          ))}
        </div>
    </div>
  );
}
