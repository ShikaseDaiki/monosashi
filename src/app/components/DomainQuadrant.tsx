"use client";

import { useDroppable } from "@dnd-kit/core";
import Item from "./Item";
import { SortableContext, useSortable } from "@dnd-kit/sortable";

export default function DomainQuadrant({ domain }: { domain: Domain }) {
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
