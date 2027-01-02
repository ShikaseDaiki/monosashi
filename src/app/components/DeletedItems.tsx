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
  return (
    <div className="flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            ゴミ箱
          </h2>
        </div>
        {items.length > 0 ? (
          <ul className="space-y-4">
            {items.map((item: Item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-4 rounded border border-gray-300 px-3 py-2"
              >
                <span className="text-sm text-gray-900">{item.name}</span>
                <span className="text-sm text-gray-500">
                  {item.deletedAt
                    ? new Date(item.deletedAt).toLocaleDateString()
                    : ""}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-sm text-gray-600">
            削除済みアイテムがありません
          </p>
        )}
      </div>
    </div>
  );
}
