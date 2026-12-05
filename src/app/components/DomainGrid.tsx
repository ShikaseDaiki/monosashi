"use client";

import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import DomainQuadrant from "./DomainQuadrant";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";

export default function DomainGrid({ domains }: { domains: Domain[] }) {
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
      <div className="grid grid-cols-2 grid-rows-2 w-4/5">
        {domains.map((domain: Domain) => (
          <DomainQuadrant key={domain.id} domain={domain} />
        ))}
      </div>
    </DndContext>
  );
}
