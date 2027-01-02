import { getServerSession } from "next-auth";
import React from "react";
import { nextAuthOptions } from "../api/auth/[...nextauth]/options";

export async function DeletedItems() {
  const session = await getServerSession(nextAuthOptions);
  const user = session?.user;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/items?userId=${user?.id}`,
  );
  const items = await response.json();
  console.log(items);
  return (
    <div>
      {items.length > 0 ? (
        items.map((item: Item) => (
          <div key={item.id} className="flex my-2 gap-2">
            <div>{item.name}</div>
            <div>
              {item.deletedAt
                ? new Date(item.deletedAt).toLocaleDateString()
                : ""}
            </div>
          </div>
        ))
      ) : (
        <div>削除済みアイテムがありません</div>
      )}
    </div>
  );
}
