import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const fieldset = tv({
  slots: {
    root: "flex flex-col gap-1.5",
    legend: "text-base leading-tight font-medium text-foreground",
  },
  variants: {
    outline: {
      false: {},
      true: {
        root: "rounded-lg border border-border p-4 shadow-sm",
        legend: "[text-box:trim-start_cap_alphabetic]",
      },
    },
  },
  defaultVariants: {
    outline: false,
  },
});

type FieldsetVariantProps = VariantProps<typeof fieldset>;

export { fieldset };
export type { FieldsetVariantProps };
