"use client";
import { useSession } from "next-auth/react";
import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function ItemCreatePage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [domains, setDomains] = useState([]);
  const [itemCategories, setItemCategories] = useState([]);
  const [rooms, setRooms] = useState([]);
  const { data: session } = useSession();

  const user = session?.user;

  const router = useRouter();

  useEffect(() => {
    const fetchOptions = async () => {
      const [domains, itemCategories, rooms] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/domains`),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/item_categories`),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/rooms`),
      ]);
      const [domainData, itemCategoryData, roomData] = await Promise.all([
        domains.json(),
        itemCategories.json(),
        rooms.json(),
      ]);

      setDomains(domainData);
      setItemCategories(itemCategoryData);
      setRooms(roomData);
    };

    fetchOptions();
  }, []);
  const createItem = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      const createItemResponse = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/items`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.get("name"),
            userId: user?.id as string,
            domainId: formData.get("domain") as string,
            itemCategoryId: formData.get("itemCategory") as string,
            roomId: (formData.get("room") as string) || null,
          }),
        },
      );
      const submitter = (e.nativeEvent as SubmitEvent)
        .submitter as HTMLButtonElement | null;
      const action = submitter?.value;

      if (createItemResponse.ok) {
        // 入力フォームを初期化
        formRef.current?.reset();
        if (action === "register") {
          router.push("/main");
        }
      }
    } catch (error) {
      alert(error);
    }
  };
  return (
    <div className="flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            アイテム登録
          </h2>
        </div>
        <form onSubmit={createItem} ref={formRef} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm text-gray-700">
              アイテム名
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="アイテム名"
              required
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label htmlFor="domain" className="block text-sm text-gray-700">
              分類
            </label>
            <select
              id="domain"
              name="domain"
              required
              defaultValue=""
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            >
              <option value="" disabled>
                分類を選択してください
              </option>
              {domains.map((domain: Domain) => (
                <option key={domain.id} value={domain.id}>
                  {domain.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="itemCategory"
              className="block text-sm text-gray-700"
            >
              カテゴリー
            </label>
            <select
              id="itemCategory"
              name="itemCategory"
              required
              defaultValue=""
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            >
              <option value="" disabled>
                カテゴリーを選択してください
              </option>
              {itemCategories.map((itemCategory: ItemCategory) => (
                <option key={itemCategory.id} value={itemCategory.id}>
                  {itemCategory.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="room" className="block text-sm text-gray-700">
              部屋（任意）
            </label>
            <select
              id="room"
              name="room"
              defaultValue=""
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            >
              <option value="">部屋を選択してください</option>
              {rooms.map((room: Room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            name="action"
            value="register"
            className="w-full rounded bg-slate-600 py-2 px-4 font-bold text-white hover:bg-slate-500"
          >
            登録
          </button>
          <button
            type="submit"
            name="action"
            value="registerContinue"
            className="w-full rounded bg-gray-900 py-2 px-4 font-bold text-white hover:bg-gray-700"
          >
            続けて登録
          </button>
        </form>
      </div>
    </div>
  );
}
