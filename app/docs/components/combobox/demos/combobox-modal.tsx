"use client";

import { useId } from "react";

import {
  Combobox,
  ComboboxArrow,
  ComboboxBackdrop,
  ComboboxClear,
  ComboboxControlGroup,
  ComboboxEmpty,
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
  ComboboxTrigger,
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

export function ComboboxModal() {
  const id = useId();

  return (
    <Combobox items={frameworks} modal>
      <ComboboxControlGroup className="w-60">
        <Label htmlFor={id}>Framework</Label>
        <ComboboxInputGroup>
          <ComboboxInput id={id} placeholder="Select framework" />
          <ComboboxInputGroupActions>
            <ComboboxClear aria-label="Clear selection" />
            <ComboboxTrigger aria-label="Open popup">
              <ComboboxIcon />
            </ComboboxTrigger>
          </ComboboxInputGroupActions>
        </ComboboxInputGroup>
      </ComboboxControlGroup>
      <ComboboxPortal>
        <ComboboxBackdrop />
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
