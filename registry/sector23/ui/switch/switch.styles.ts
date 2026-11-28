import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const switchStyles = tv({
  slots: {
    root: [
      "flex shrink-0 items-center rounded-full border p-0.5 shadow-sm transition-[background-color,border-color,box-shadow,opacity] duration-150 ease-default will-change-transform outline-none",
      "focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-checked:bg-primary",
      "data-disabled:opacity-50",
      "focus-visible:data-invalid:ring-destructive/40",
      "data-unchecked:border-input",
      "focus-visible:[[data-checked],[data-unchecked]]:border-ring",
      "not-data-disabled:data-invalid:[[data-checked],[data-unchecked]]:border-destructive",
    ],
    thumb: [
      "rounded-full transition-[background-color,translate] duration-200 ease-emphasized",
      "data-checked:translate-x-4 data-checked:bg-primary-foreground",
      "data-unchecked:bg-primary",
      "motion-reduce:transition-none",
    ],
  },
  variants: {
    size: {
      small: {
        root: "h-4 w-8",
        thumb: "size-2.5",
      },
      medium: {
        root: "h-4.5 w-8.5",
        thumb: "size-3",
      },
      large: {
        root: "h-5 w-9",
        thumb: "size-3.5",
      },
    },
  },
  defaultVariants: {
    size: "medium",
  },
});

type SwitchVariantProps = VariantProps<typeof switchStyles>;

export { switchStyles };
export type { SwitchVariantProps };
