"use client";

import {
  Autocomplete,
  AutocompleteClear,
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
import { Field, FieldError, FieldLabel } from "@/registry/sector23/ui/field";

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

export function AutocompleteInvalid() {
  return (
    <Field invalid className="w-60">
      <Autocomplete items={tags} mode="both">
        <FieldLabel>Search tags</FieldLabel>
        <AutocompleteInputGroup>
          <AutocompleteInput placeholder="e.g. feature" />
          <AutocompleteInputGroupActions>
            <AutocompleteClear aria-label="Clear input" />
            <AutocompleteTrigger aria-label="Open popup">
              <AutocompleteIcon />
            </AutocompleteTrigger>
          </AutocompleteInputGroupActions>
        </AutocompleteInputGroup>
        <AutocompletePortal>
          <AutocompletePositioner className="data-empty:hidden">
            <AutocompletePopup>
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
      <FieldError match>Please enter a valid tag.</FieldError>
    </Field>
  );
}
