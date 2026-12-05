"use client";

import {
  closestCenter,
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import Item from "./Item";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
} from "@dnd-kit/sortable";
import { useState } from "react";

export default function DomainQuadrant({ domain }: { domain: Domain }) {
  const [items, setItems] = useState<Item[]>(domain.items);
  const getDomainPosition = (domain: Domain) => {
    const row = domain.verticalAxisOption.isPositive ? 1 : 2;
    const column = domain.horizontalAxisOption.isPositive ? 2 : 1;
    return {
      gridRow: row,
      gridColumn: column,
    };
  };
  // センサー（どのような入力でドラッグを開始するか）の設定
  // ここではポインター（マウスやタッチ）とキーボード操作を有効にしている
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // ドラッグ終了時の処理
  // const handleDragEnd = (event: DragEndEvent) => {
  //   const { active, over } = event;

  //   // overがnullの場合（ドロップ先がない場合）は何もしない
  //   if (!over) {
  //     return;
  //   }

  //   // ドラッグ元とドロップ先が同じ場合は何もしない
  //   if (active.id !== over.id) {
  //     setItems((currentItems) => {
  //       // 元のインデックスと新しいインデックスを取得
  //       const oldIndex = currentItems.indexOf((item) => item.id === active.id);
  //       const newIndex = currentItems.indexOf((item) => item.id === over.id);

  //       // arrayMoveユーティリティを使って配列を並び替える
  //       return arrayMove(currentItems, oldIndex, newIndex);
  //     });
  //   }
  // };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      // onDragEnd={handleDragEnd}
    >
      <section
        key={domain.id}
        style={getDomainPosition(domain)}
        className="border p-4"
      >
        <div key={domain.id}>
          <h2 className="text-center">{domain.name}</h2>
          <SortableContext items={items}>
            <div className="flex gap-2">
              {domain.items.map((item: Item) => (
                <Item key={item.id} item={item} />
              ))}
            </div>
          </SortableContext>
        </div>
      </section>
    </DndContext>
  );
}
