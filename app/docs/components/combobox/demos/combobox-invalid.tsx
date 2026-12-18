"use client";

import {
  Combobox,
  ComboboxArrow,
  ComboboxClear,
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
import { Field, FieldError, FieldLabel } from "@/registry/sector23/ui/field";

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

export function ComboboxInvalid() {
  return (
    <Field invalid className="w-60">
      <Combobox items={frameworks}>
        <FieldLabel>Framework</FieldLabel>
        <ComboboxInputGroup>
          <ComboboxInput placeholder="Select framework" />
          <ComboboxInputGroupActions>
            <ComboboxClear aria-label="Clear selection" />
            <ComboboxTrigger aria-label="Open popup">
              <ComboboxIcon />
            </ComboboxTrigger>
          </ComboboxInputGroupActions>
        </ComboboxInputGroup>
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
      <FieldError match>Please select a framework.</FieldError>
    </Field>
  );
}
