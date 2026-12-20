"use client";

import { useState } from "react";

import {
  ListBox,
  ListboxItem,
  ListboxItemIndicator,
  ListboxLabel,
  ListboxList,
} from "@/registry/sector23/ui/listbox";

const items = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Pineapple", value: "pineapple" },
];

export function ListboxMultiple() {
  const [value, setValue] = useState(["apple", "grapes"]);

  return (
    <ListBox multiple value={value} onValueChange={setValue}>
      <div className="flex w-60 flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <ListboxLabel>Fruit</ListboxLabel>
          <span className="text-sm text-muted-foreground tabular-nums">
            {value.length} of {items.length} selected
          </span>
        </div>
        <ListboxList>
          {items.map((item) => (
            <ListboxItem key={item.value} value={item.value}>
              <span>{item.label}</span>
              <ListboxItemIndicator />
            </ListboxItem>
          ))}
        </ListboxList>
      </div>
    </ListBox>
  );
}
