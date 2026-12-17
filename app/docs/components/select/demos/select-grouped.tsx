import { Fragment } from "react";

import {
  Select,
  SelectGroup,
  SelectGroupLabel,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectScrollDownArrow,
  SelectScrollUpArrow,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/registry/sector23/ui/select";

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

const items = groups.flatMap((group) => group.items);

export function SelectGrouped() {
  return (
    <div className="flex flex-col gap-1.5">
      <Select items={items}>
        <SelectLabel>Timezone</SelectLabel>
        <SelectTrigger className="w-56">
          <SelectValue placeholder="Select timezone" />
          <SelectIcon />
        </SelectTrigger>
        <SelectPortal>
          <SelectPositioner>
            <SelectPopup>
              <SelectScrollUpArrow />
              <SelectList>
                {groups.map((group, index) => (
                  <Fragment key={group.label}>
                    {index > 0 && <SelectSeparator />}
                    <SelectGroup>
                      <SelectGroupLabel>{group.label}</SelectGroupLabel>
                      {group.items.map(({ label, value }) => (
                        <SelectItem key={value} value={value}>
                          <SelectItemText>{label}</SelectItemText>
                          <SelectItemIndicator />
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </Fragment>
                ))}
              </SelectList>
              <SelectScrollDownArrow />
            </SelectPopup>
          </SelectPositioner>
        </SelectPortal>
      </Select>
    </div>
  );
}
