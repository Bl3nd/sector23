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

export function ListboxItemDisabled() {
  return (
    <ListBox defaultValue="apple">
      <div className="flex w-60 flex-col gap-1.5 rounded-lg border border-border p-3">
        <ListboxLabel>Fruit</ListboxLabel>
        <ListboxList>
          {items.map((item) => (
            <ListboxItem key={item.value} value={item.value} disabled={item.value === "blueberry"}>
              <span>{item.label}</span>
              <ListboxItemIndicator />
            </ListboxItem>
          ))}
        </ListboxList>
      </div>
    </ListBox>
  );
}
