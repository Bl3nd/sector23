"use client";

import { useId } from "react";

import {
  Combobox,
  ComboboxArrow,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxControlGroup,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxValue,
} from "@/registry/sector23/ui/combobox";
import { Label } from "@/registry/sector23/ui/label";

interface Framework {
  label: string;
  value: string;
}

const frameworks: Framework[] = [
  { label: "Next.js", value: "nextjs" },
  { label: "Astro", value: "astro" },
  { label: "Remix", value: "remix" },
  { label: "SvelteKit", value: "sveltekit" },
  { label: "Nuxt", value: "nuxt" },
  { label: "SolidStart", value: "solidstart" },
  { label: "Qwik", value: "qwik" },
  { label: "Gatsby", value: "gatsby" },
];

export function ComboboxMultiple() {
  const id = useId();

  return (
    <Combobox items={frameworks} multiple defaultValue={[frameworks[0], frameworks[1]]}>
      <ComboboxControlGroup className="w-72">
        <Label htmlFor={id}>Frameworks</Label>
        <ComboboxInputGroup>
          <ComboboxValue>
            {(value: Framework[]) => (
              <ComboboxChips aria-label={value.length > 0 ? "Selected frameworks" : undefined}>
                {value.map((framework) => (
                  <ComboboxChip
                    key={framework.value}
                    aria-label={framework.label}
                    aria-description="Press Backspace or Delete to remove"
                  >
                    {framework.label}
                    <ComboboxChipRemove aria-label={`Remove ${framework.value}`} />
                  </ComboboxChip>
                ))}
                <ComboboxInput
                  id={id}
                  placeholder={value.length > 0 ? "" : "e.g Next.js"}
                  aria-description={
                    value.length > 0
                      ? `${value.length} selected. From the start of the input, press Left Arrow to focus the selected items`
                      : undefined
                  }
                />
              </ComboboxChips>
            )}
          </ComboboxValue>
        </ComboboxInputGroup>
      </ComboboxControlGroup>
      <ComboboxPortal>
        <ComboboxPositioner>
          <ComboboxPopup>
            <ComboboxArrow />
            <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
            <ComboboxList>
              {(framework: Framework) => (
                <ComboboxItem key={framework.value} value={framework}>
                  <span>{framework.label}</span>
                  <ComboboxItemIndicator />
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxPopup>
        </ComboboxPositioner>
      </ComboboxPortal>
    </Combobox>
  );
}
