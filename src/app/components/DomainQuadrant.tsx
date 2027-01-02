"use client";

import { useDroppable } from "@dnd-kit/core";
import Item from "./Item";
import { SortableContext } from "@dnd-kit/sortable";
import { FaRegTrashAlt } from "react-icons/fa";

export default function DomainQuadrant({
  domain,
  setIsOpenDeleteItemsModal,
  onEditItem,
}: {
  domain: Domain;
  setIsOpenDeleteItemsModal: (isOpen: boolean) => void;
  onEditItem: (item: Item) => void;
}) {
  const { setNodeRef } = useDroppable({
    id: `domain:${domain.id}`,
  });
  const getDomainPosition = (domain: Domain) => {
    const row = domain.verticalAxisOption.isPositive ? 1 : 2;
    const column = domain.horizontalAxisOption.isPositive ? 2 : 1;
    return {
      gridRow: row,
      gridColumn: column,
    };
  };
  const isDeleteArea =
    getDomainPosition(domain).gridRow === 2 &&
    getDomainPosition(domain).gridColumn === 1;

  return (
    <section
      key={domain.id}
      style={getDomainPosition(domain)}
      className="rounded border border-gray-300 p-4"
      ref={setNodeRef}
    >
      <SortableContext items={domain.items}>
        <div key={domain.id}>
          <div className="grid grid-cols-3 items-center">
            <div></div>
            <h2 className="text-center text-sm font-bold text-gray-900">
              {domain.name}
            </h2>
            {isDeleteArea && domain.items.length > 0 && (
              <button
                type="button"
                onClick={() => setIsOpenDeleteItemsModal(true)}
                className="justify-self-end text-gray-700 hover:cursor-pointer hover:text-gray-900"
              >
                <FaRegTrashAlt />
              </button>
            )}
          </div>
          <div className="mt-4 flex min-h-8 flex-wrap gap-2">
            {domain.items.map((item: Item) => (
              <Item key={item.id} item={item} onEdit={() => onEditItem(item)} />
            ))}
          </div>
        </div>
      </SortableContext>
    </section>
  );
}
