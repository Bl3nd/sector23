"use client";

import { useId } from "react";

import {
  Autocomplete,
  AutocompleteArrow,
  AutocompleteClear,
  AutocompleteControlGroup,
  AutocompleteEmpty,
  AutocompleteIcon,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteInputGroupActions,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompletePortal,
  AutocompletePositioner,
  AutocompleteTrigger,
} from "@/registry/sector23/ui/autocomplete";
import { Label } from "@/registry/sector23/ui/label";

interface Tag {
  id: string;
  value: string;
}

const tags: Tag[] = [
  { id: "t1", value: "feature" },
  { id: "t2", value: "fix" },
  { id: "t3", value: "bug" },
  { id: "t4", value: "docs" },
  { id: "t5", value: "refactor" },
  { id: "t6", value: "performance" },
  { id: "t7", value: "accessibility" },
  { id: "t8", value: "testing" },
];

export function AutocompleteClearDisabled() {
  const id = useId();

  return (
    <Autocomplete items={tags} defaultValue={"feature"}>
      <AutocompleteControlGroup className="w-60">
        <Label htmlFor={id}>Search tags</Label>
        <AutocompleteInputGroup>
          <AutocompleteInput id={id} placeholder="e.g. feature" />
          <AutocompleteInputGroupActions>
            <AutocompleteClear aria-label="Clear input" disabled />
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
              {(tag: Tag) => (
                <AutocompleteItem key={tag.id} value={tag}>
                  {tag.value}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompletePopup>
        </AutocompletePositioner>
      </AutocompletePortal>
    </Autocomplete>
  );
}
