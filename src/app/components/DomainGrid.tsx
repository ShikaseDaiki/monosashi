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
import { useState } from "react";
import { DeleteComfirmModal } from "./DeleteComfirmModal";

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

  // センサー（どのような入力でドラッグを開始するか）の設定
  // ここではポインター（マウスやタッチ）とキーボード操作を有効にしている
  const sensors = useSensors(
    useSensor(PointerSensor),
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
    const previous = domainList;
    setDomainList((current) =>
      current.map((domain) => {
        if (
          domain.verticalAxisOption.isPositive &&
          domain.horizontalAxisOption.isPositive
        ) {
          return {
            ...domain,
          };
        }
        return domain;
      }),
    );
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/items?userId=${userId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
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
      <div className="grid grid-cols-2 grid-rows-2 w-4/5">
        {domainList.map((domain: Domain) => (
          <DomainQuadrant
            key={domain.id}
            domain={domain}
            setIsOpenDeleteItemsModal={setIsOpenDeleteItemsModal}
          />
        ))}
      </div>
    </DndContext>
  );
}
