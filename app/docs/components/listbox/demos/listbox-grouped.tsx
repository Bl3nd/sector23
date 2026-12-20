import {
  ListBox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxItemIndicator,
  ListboxLabel,
  ListboxList,
} from "@/registry/sector23/ui/listbox";

const groups = [
  {
    label: "North America",
    items: [
      { label: "Eastern (EST)", value: "est" },
      { label: "Central (CST)", value: "cst" },
      { label: "Pacific (PST)", value: "pst" },
    ],
  },
  {
    label: "Europe",
    items: [
      { label: "London (GMT)", value: "gmt" },
      { label: "Central European (CET)", value: "cet" },
    ],
  },
  {
    label: "Asia",
    items: [
      { label: "India (IST)", value: "ist" },
      { label: "Japan (JST)", value: "jst" },
    ],
  },
];

export function ListboxGrouped() {
  return (
    <ListBox defaultValue="est" size="medium">
      <div className="flex w-60 flex-col gap-1.5 rounded-lg border border-border p-3">
        <ListboxLabel>Timezone</ListboxLabel>
        <ListboxList>
          {groups.map((group) => (
            <ListboxGroup key={group.label}>
              <ListboxGroupLabel>{group.label}</ListboxGroupLabel>
              {group.items.map((item) => (
                <ListboxItem key={item.value} value={item.value}>
                  <span>{item.label}</span>
                  <ListboxItemIndicator />
                </ListboxItem>
              ))}
            </ListboxGroup>
          ))}
        </ListboxList>
      </div>
    </ListBox>
  );
}
