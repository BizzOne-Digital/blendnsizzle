"use client";

import { useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, GripVertical } from "lucide-react";

/**
 * Vertical list that can be reordered by dragging the grip handle (desktop)
 * or with the up/down buttons (mobile / keyboard). Calls onReorder with the
 * new array; the parent is responsible for saving it.
 */
export default function SortableList<T extends { _id: string }>({
  items,
  onReorder,
  renderItem,
  disabled,
}: {
  items: T[];
  onReorder: (next: T[]) => void;
  renderItem: (item: T) => ReactNode;
  disabled?: boolean;
}) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  function move(from: number, to: number) {
    if (disabled || from === to || to < 0 || to >= items.length) return;
    const next = [...items];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onReorder(next);
  }

  return (
    <ul className="divide-y divide-beige">
      {items.map((item, index) => (
        <li
          key={item._id}
          draggable={!disabled}
          onDragStart={(e) => {
            setDragIndex(index);
            e.dataTransfer.effectAllowed = "move";
          }}
          onDragOver={(e) => {
            e.preventDefault();
            if (overIndex !== index) setOverIndex(index);
          }}
          onDrop={(e) => {
            e.preventDefault();
            if (dragIndex !== null) move(dragIndex, index);
            setDragIndex(null);
            setOverIndex(null);
          }}
          onDragEnd={() => {
            setDragIndex(null);
            setOverIndex(null);
          }}
          className={`flex items-center gap-3 p-4 transition-colors ${
            dragIndex === index ? "opacity-40" : ""
          } ${overIndex === index && dragIndex !== index ? "bg-orange/5" : ""}`}
        >
          <span
            className="hidden shrink-0 cursor-grab text-charcoal/35 active:cursor-grabbing sm:block"
            title="Drag to reorder"
          >
            <GripVertical size={18} />
          </span>
          <div className="flex shrink-0 flex-col">
            <button
              type="button"
              onClick={() => move(index, index - 1)}
              disabled={disabled || index === 0}
              className="focus-ring rounded p-0.5 text-charcoal/40 hover:text-orange-deep disabled:opacity-25"
              aria-label="Move up"
            >
              <ArrowUp size={14} />
            </button>
            <button
              type="button"
              onClick={() => move(index, index + 1)}
              disabled={disabled || index === items.length - 1}
              className="focus-ring rounded p-0.5 text-charcoal/40 hover:text-orange-deep disabled:opacity-25"
              aria-label="Move down"
            >
              <ArrowDown size={14} />
            </button>
          </div>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}

export async function saveOrder(type: "menu" | "categories", ids: string[]) {
  const res = await fetch("/api/admin/reorder", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, ids }),
  });
  if (!res.ok) throw new Error("Failed to save order");
}
