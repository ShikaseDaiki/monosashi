"use client";

import { useDroppable } from "@dnd-kit/core";
import Item from "./Item";
import { SortableContext } from "@dnd-kit/sortable";

export default function DomainQuadrant({
  domain,
  deleteItems,
}: {
  domain: Domain;
  deleteItems: () => void;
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
      className="border p-4"
      ref={setNodeRef}
    >
      <SortableContext items={domain.items}>
        <div key={domain.id}>
          <h2 className="text-center">{domain.name}</h2>
          {isDeleteArea && (
            <button
              type="button"
              onClick={deleteItems}
              className="bg-red-500 text-white p-2 rounded-md"
            >
              削除
            </button>
          )}
          <div className="flex gap-2">
            {domain.items.map((item: Item) => (
              <Item key={item.id} item={item} />
            ))}
          </div>
        </div>
      </SortableContext>
    </section>
  );
}
