"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

export default function Item({
  item,
  onEdit,
}: {
  item: Item;
  onEdit: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transition,
    transform,
    isDragging,
  } = useSortable({
    id: item.id,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 10 : "auto",
  };
  return (
    <div style={style} ref={setNodeRef}>
      <span
        {...attributes}
        {...listeners}
        key={item.id}
        onClick={onEdit}
        className="inline-block cursor-pointer rounded border border-gray-300 px-3 py-2 text-sm text-gray-900"
      >
        {item.name}
      </span>
    </div>
  );
}
