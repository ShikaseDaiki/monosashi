"use client";

import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import DomainQuadrant from "./DomainQuadrant";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useMemo, useState } from "react";
import { DeleteComfirmModal } from "./DeleteComfirmModal";
import ItemEditModal from "./ItemEditModal";

export default function DomainGrid({
  domains,
  userId,
}: {
  domains: Domain[];
  userId: string;
}) {
  const [domainList, setDomainList] = useState<Domain[]>(domains);
  const [isOpenDeleteItemsModal, setIsOpenDeleteItemsModal] =
    useState<boolean>(false);
  const [roomId, setRoomId] = useState<string>("");
  const [itemCategoryId, setItemCategoryId] = useState<string>("");
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const updateItem = async (values: ItemEditValues) => {
    if (!editingItem) return;
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/items/${editingItem.id}?userId=${userId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      },
    );
    if (!response.ok) {
      alert("アイテムの更新に失敗しました");
      return;
    }
    const updated: Item = await response.json();

    setDomainList((current) =>
      current.map((domain) => {
        const exists = domain.items.some((item) => item.id === updated.id);
        if (domain.id === updated.domainId) {
          return {
            ...domain,
            items: exists
              ? domain.items.map((item) =>
                  item.id === updated.id ? updated : item,
                )
              : [...domain.items, updated],
          };
        }
        return exists
          ? {
              ...domain,
              items: domain.items.filter((item) => item.id !== updated.id),
            }
          : domain;
      }),
    );
    setEditingItem(null);
  };

  const allItems = domainList.flatMap((domain) => domain.items);
  const roomOptions = Array.from(
    new Map(
      allItems
        .filter((item) => item.room)
        .map((item) => [item.room!.id, item.room!]),
    ).values(),
  );

  const categoryOptions = Array.from(
    new Map(
      allItems.map((item) => [item.itemCategory.id, item.itemCategory]),
    ).values(),
  );

  const filteredDomains = useMemo(
    () =>
      domainList.map((domain) => ({
        ...domain,
        items: domain.items.filter((item) => {
          const matchRoom =
            roomId === "" ||
            (roomId === "none"
              ? item.room?.id === null
              : item.room?.id === roomId);
          const matchCategory =
            itemCategoryId === "" || item.itemCategory.id === itemCategoryId;
          return matchRoom && matchCategory;
        }),
      })),
    [domainList, roomId, itemCategoryId],
  );

  // センサー（どのような入力でドラッグを開始するか）の設定
  // ここではポインター（マウスやタッチ）とキーボード操作を有効にしている
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const domainIdOfItem = (itemId: string) => {
    return domainList.find((domain) =>
      domain.items.some((item) => item.id === itemId),
    )?.id;
  };
  const domainIdOfDrop = (overId: string) => {
    if (overId.startsWith("domain")) return overId.slice("domain:".length);
    return domainIdOfItem(overId);
  };

  // ドラッグ終了時の処理
  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;
    const fromDomainId = domainIdOfItem(String(active.id));
    const toDomainId = domainIdOfDrop(String(over.id));

    if (!fromDomainId || !toDomainId || fromDomainId === toDomainId) return;

    const previous = domainList;
    setDomainList((current) =>
      current.map((domain) => {
        if (domain.id === fromDomainId) {
          return {
            ...domain,
            items: domain.items.filter((item) => item.id !== active.id),
          };
        }
        if (domain.id === toDomainId) {
          const moved = current
            .flatMap((entry) => entry.items)
            .find((item) => item.id === active.id);
          if (!moved) return domain;
          return {
            ...domain,
            items: [...domain.items, { ...moved, domainId: toDomainId }],
          };
        }
        return domain;
      }),
    );

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/items/${active.id}?userId=${userId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domainId: toDomainId }),
      },
    );
    if (!response.ok) setDomainList(previous);
  };

  const deleteItems = async () => {
    const deleteDomain = filteredDomains.find(
      (domain) =>
        !domain.verticalAxisOption.isPositive &&
        !domain.horizontalAxisOption.isPositive,
    );
    const itemIds = deleteDomain?.items.map((item) => item.id) || [];
    if (itemIds.length === 0) {
      setIsOpenDeleteItemsModal(false);
      return;
    }
    const previous = domainList;
    setDomainList((current) =>
      current.map((domain) => ({
        ...domain,
        items: domain.items.filter((item) => !itemIds.includes(item.id)),
      })),
    );
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/items?userId=${userId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemIds }),
      },
    );
    if (!response.ok) setDomainList(previous);
    const domainsResponse = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/domains?userId=${userId}`,
    );
    if (!domainsResponse.ok) return;
    const domains: Domain[] = await domainsResponse.json();
    setDomainList(domains);
    setIsOpenDeleteItemsModal(false);
  };

  return (
    <div className="flex w-full max-w-5xl flex-col items-center space-y-8">
      <div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
          アイテム一覧
        </h2>
      </div>
      <div className="flex w-4/5 gap-4">
        <div className="flex-1">
          <label htmlFor="roomFilter" className="block text-sm text-gray-700">
            部屋
          </label>
          <select
            id="roomFilter"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
          >
            <option value="">すべての部屋</option>
            {roomOptions.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
            <option value="none">未設定</option>
          </select>
        </div>
        <div className="flex-1">
          <label
            htmlFor="categoryFilter"
            className="block text-sm text-gray-700"
          >
            カテゴリー
          </label>
          <select
            id="categoryFilter"
            value={itemCategoryId}
            onChange={(e) => setItemCategoryId(e.target.value)}
            className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
          >
            <option value="">すべてのカテゴリー</option>
            {categoryOptions.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={pointerWithin}
        onDragOver={handleDragEnd}
      >
        {isOpenDeleteItemsModal && (
          <DeleteComfirmModal
            setIsOpenDeleteItemsModal={setIsOpenDeleteItemsModal}
            deleteItems={deleteItems}
          />
        )}
        <div className="grid w-4/5 grid-cols-2 grid-rows-2 gap-4">
          {filteredDomains.map((domain: Domain) => (
            <DomainQuadrant
              key={domain.id}
              domain={domain}
              setIsOpenDeleteItemsModal={setIsOpenDeleteItemsModal}
              onEditItem={setEditingItem}
            />
          ))}
        </div>
        {editingItem && (
          <ItemEditModal
            item={editingItem}
            domains={domainList}
            onClose={() => setEditingItem(null)}
            onSave={updateItem}
          />
        )}
      </DndContext>
    </div>
  );
}
