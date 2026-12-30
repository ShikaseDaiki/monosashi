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
    <>
      <div>アイテム作成画面</div>
      <form onSubmit={createItem} ref={formRef}>
        <input type="text" name="name" placeholder="アイテム名" required />
        <select name="domain" required defaultValue="">
          <option value="" disabled>
            分類を選択してください
          </option>
          {domains.map((domain: Domain) => (
            <option key={domain.id} value={domain.id}>
              {domain.name}
            </option>
          ))}
        </select>
        <select name="itemCategory" required defaultValue="">
          <option value="" disabled>
            カテゴリーを選択してください
          </option>
          {itemCategories.map((itemCategory: ItemCategory) => (
            <option key={itemCategory.id} value={itemCategory.id}>
              {itemCategory.name}
            </option>
          ))}
        </select>
        <select name="room" defaultValue="">
          <option value="" disabled>
            部屋を選択してください
          </option>
          {rooms.map((room: Room) => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
        <button type="submit" name="action" value="register">
          登録
        </button>
        <button type="submit" name="action" value="registerContinue">
          続けて登録
        </button>
      </form>
    </>
  );
}
