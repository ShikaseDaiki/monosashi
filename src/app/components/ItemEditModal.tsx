import React, { useEffect, useState } from "react";
import { LoadingIcon } from "./LoadingIcon";

const ItemEditModal = ({
  item,
  domains,
  onClose,
  onSave,
}: {
  item: Item;
  domains: Domain[];
  onClose: () => void;
  onSave: (values: ItemEditValues) => Promise<void>;
}) => {
  const [itemCategories, setItemCategories] = useState<ItemCategory[] | null>(
    null,
  );
  const [rooms, setRooms] = useState<Room[] | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  useEffect(() => {
    const fetchOptions = async () => {
      const [categoriesResponse, roomsResponse] = await Promise.all([
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/item_categories`),
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/rooms`),
      ]);
      setItemCategories(await categoriesResponse.json());
      setRooms(await roomsResponse.json());
    };
    fetchOptions();
  }, []);

  const submit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    setIsSaving(true);
    await onSave({
      name: String(formData.get("name")).trim(),
      itemCategoryId: String(formData.get("itemCategoryId")),
      roomId: String(formData.get("roomId")) || null,
      domainId: String(formData.get("domainId")),
    });
    setIsSaving(false);
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="w-96 rounded-md bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-4 text-lg font-bold">アイテムの編集</h2>
        {!itemCategories || !rooms ? (
          <LoadingIcon />
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-3">
            <input
              name="name"
              defaultValue={item.name}
              maxLength={20}
              required
              className="rounded border px-2 py-1"
            />
            <select name="itemCategoryId" defaultValue={item.itemCategory.id}>
              {itemCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <select name="roomId" defaultValue={item.room?.id ?? ""}>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
              <option value="">未設定</option>
            </select>
            <select name="domainId" defaultValue={item.domainId}>
              {domains.map((domain) => (
                <option key={domain.id} value={domain.id}>
                  {domain.name}
                </option>
              ))}
            </select>
            <div className="mt-2 flex justify-end gap-2">
              <button type="button" onClick={onClose}>
                キャンセル
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="rounded-md bg-slate-600 px-3 py-2 text-white disabled:opacity-50"
              >
                保存
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ItemEditModal;
