"use client";

import { Fragment, useId } from "react";

import {
  Combobox,
  ComboboxArrow,
  ComboboxClear,
  ComboboxCollection,
  ComboboxControlGroup,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxIcon,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxInputGroupActions,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxSeparator,
  ComboboxTrigger,
} from "@/registry/sector23/ui/combobox";
import { Label } from "@/registry/sector23/ui/label";

interface Timezone {
  label: string;
  value: string;
}

interface TimezoneGroup {
  label: string;
  items: Timezone[];
}

const groups: TimezoneGroup[] = [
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

export function ComboboxGrouped() {
  const id = useId();

  return (
    <Combobox items={groups}>
      <ComboboxControlGroup className="w-60">
        <Label htmlFor={id}>Timezone</Label>
        <ComboboxInputGroup>
          <ComboboxInput id={id} placeholder="Select timezone" />
          <ComboboxInputGroupActions>
            <ComboboxClear aria-label="Clear selection" />
            <ComboboxTrigger aria-label="Open popup">
              <ComboboxIcon />
            </ComboboxTrigger>
          </ComboboxInputGroupActions>
        </ComboboxInputGroup>
      </ComboboxControlGroup>
      <ComboboxPortal>
        <ComboboxPositioner>
          <ComboboxPopup>
            <ComboboxArrow />
            <ComboboxEmpty>No timezones found.</ComboboxEmpty>
            <ComboboxList>
              {(group: TimezoneGroup, index: number) => (
                <Fragment key={group.label}>
                  {index > 0 && <ComboboxSeparator />}
                  <ComboboxGroup items={group.items}>
                    <ComboboxGroupLabel>{group.label}</ComboboxGroupLabel>
                    <ComboboxCollection>
                      {(timezone: Timezone) => (
                        <ComboboxItem key={timezone.value} value={timezone}>
                          <span>{timezone.label}</span>
                          <ComboboxItemIndicator />
                        </ComboboxItem>
                      )}
                    </ComboboxCollection>
                  </ComboboxGroup>
                </Fragment>
              )}
            </ComboboxList>
          </ComboboxPopup>
        </ComboboxPositioner>
      </ComboboxPortal>
    </Combobox>
  );
}
