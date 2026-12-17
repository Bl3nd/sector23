"use client";

import {
  Select,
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
  SelectTrigger,
  SelectValue,
} from "@/registry/sector23/ui/select";

interface Region {
  id: string;
  name: string;
  location: string;
}

const regions: Region[] = [
  { id: "us-east", name: "US East", location: "Virginia" },
  { id: "us-west", name: "US West", location: "Oregon" },
  { id: "eu-central", name: "EU Central", location: "Frankfurt" },
  { id: "ap-northeast", name: "AP Northeast", location: "Tokyo" },
];

export function SelectObjectValues() {
  return (
    <div className="flex flex-col gap-1.5">
      <Select<Region>
        defaultValue={regions[0]}
        itemToStringLabel={(region) => `${region.name} (${region.location})`}
        itemToStringValue={(region) => region.id}
        isItemEqualToValue={(item, value) => item.id === value.id}
      >
        <SelectLabel>Region</SelectLabel>
        <SelectTrigger className="w-56">
          <SelectValue placeholder="Select region">
            {(region: Region) => (
              <span className="flex flex-col items-start py-1">
                <span>{region.name}</span>
                <span className="text-xs text-muted-foreground">{region.location}</span>
              </span>
            )}
          </SelectValue>
          <SelectIcon />
        </SelectTrigger>
        <SelectPortal>
          <SelectPositioner>
            <SelectPopup>
              <SelectScrollUpArrow />
              <SelectList>
                {regions.map((region) => (
                  <SelectItem key={region.id} value={region} className="py-1.5">
                    <SelectItemText className="flex flex-col">
                      <span>{region.name}</span>
                      <span className="text-xs text-muted-foreground">{region.location}</span>
                    </SelectItemText>
                    <SelectItemIndicator />
                  </SelectItem>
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
