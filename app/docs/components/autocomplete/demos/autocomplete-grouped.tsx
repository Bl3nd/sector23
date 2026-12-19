"use client";

import { Fragment, useId } from "react";

import {
  Autocomplete,
  AutocompleteArrow,
  AutocompleteClear,
  AutocompleteCollection,
  AutocompleteControlGroup,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteIcon,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteInputGroupActions,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompletePortal,
  AutocompletePositioner,
  AutocompleteSeparator,
  AutocompleteTrigger,
} from "@/registry/sector23/ui/autocomplete";
import { Label } from "@/registry/sector23/ui/label";

interface Tag {
  id: string;
  value: string;
}

interface TagGroup {
  label: string;
  items: Tag[];
}

const groups: TagGroup[] = [
  {
    label: "Changes",
    items: [
      { id: "t1", value: "feature" },
      { id: "t2", value: "fix" },
      { id: "t3", value: "bug" },
      { id: "t4", value: "refactor" },
    ],
  },
  {
    label: "Quality",
    items: [
      { id: "t5", value: "performance" },
      { id: "t6", value: "accessibility" },
      { id: "t7", value: "testing" },
    ],
  },
  {
    label: "Documentation",
    items: [
      { id: "t8", value: "docs" },
      { id: "t9", value: "examples" },
    ],
  },
];

export function AutocompleteGrouped() {
  const id = useId();

  return (
    <Autocomplete items={groups}>
      <AutocompleteControlGroup className="w-60">
        <Label htmlFor={id}>Search tags</Label>
        <AutocompleteInputGroup>
          <AutocompleteInput id={id} placeholder="e.g. feature" />
          <AutocompleteInputGroupActions>
            <AutocompleteClear aria-label="Clear input" />
            <AutocompleteTrigger aria-label="Open popup">
              <AutocompleteIcon />
            </AutocompleteTrigger>
          </AutocompleteInputGroupActions>
        </AutocompleteInputGroup>
      </AutocompleteControlGroup>
      <AutocompletePortal>
        <AutocompletePositioner>
          <AutocompletePopup>
            <AutocompleteArrow />
            <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
            <AutocompleteList>
              {(group: TagGroup, index: number) => (
                <Fragment key={group.label}>
                  {index > 0 && <AutocompleteSeparator />}
                  <AutocompleteGroup items={group.items}>
                    <AutocompleteGroupLabel>{group.label}</AutocompleteGroupLabel>
                    <AutocompleteCollection>
                      {(tag: Tag) => (
                        <AutocompleteItem key={tag.id} value={tag}>
                          {tag.value}
                        </AutocompleteItem>
                      )}
                    </AutocompleteCollection>
                  </AutocompleteGroup>
                </Fragment>
              )}
            </AutocompleteList>
          </AutocompletePopup>
        </AutocompletePositioner>
      </AutocompletePortal>
    </Autocomplete>
  );
}
