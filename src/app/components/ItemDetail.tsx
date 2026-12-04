import { getServerSession } from "next-auth";
import React from "react";
import { nextAuthOptions } from "../api/auth/[...nextauth]/options";

export const ItemDetail = async (props: ItemPageProps) => {
  const { id } = await props.params;
  const session = await getServerSession(nextAuthOptions);
  const user = session?.user;
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/items/${id}?userId=${user?.id}`,
  );
  const item = await response.json();
  console.log(item);
  return (
    <div>
      <p>アイテム名: {item.name}</p>
      <p>アイテム説明: {item.description}</p>
      <p>アイテムカテゴリー: {item.itemCategory.name}</p>
      <p>ドメイン: {item.domain.name}</p>
    </div>
  );
};
