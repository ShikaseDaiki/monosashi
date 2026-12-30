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
    <div style={style} ref={setNodeRef} className="">
      <span {...attributes} {...listeners} key={item.id} onClick={onEdit}>
        {item.name}
      </span>
    </div>
  );
}
