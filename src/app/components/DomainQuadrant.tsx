"use client";

import Item from "./Item";
import { SortableContext } from "@dnd-kit/sortable";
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

  return (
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
  );
}
