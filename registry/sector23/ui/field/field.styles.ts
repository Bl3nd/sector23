import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const field = tv({
  slots: {
    root: "flex flex-col gap-1.5",
    label: [
      "text-sm font-medium text-foreground",
      "has-[[data-slot=checkbox],[data-slot=radio],[data-slot=switch]]:flex has-[[data-slot=checkbox],[data-slot=radio],[data-slot=switch]]:items-center has-[[data-slot=checkbox],[data-slot=radio],[data-slot=switch]]:gap-1.5",
    ],
    control: [
      "inline-flex w-full min-w-0 items-center rounded-md border border-input font-normal text-foreground shadow-md transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-default outline-none",
      "placeholder:text-muted-foreground",
      "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-disabled:opacity-50",
      "not-data-disabled:data-invalid:border-destructive",
      "focus-visible:data-invalid:ring-destructive/40",
      "any-pointer-coarse:text-base",
    ],
    description: [
      "text-sm text-muted-foreground transition-opacity duration-150 ease-default",
      "data-disabled:opacity-50",
    ],
    item: "",
    error: [
      "text-sm leading-tight font-medium transition-[color,opacity] duration-150 ease-default",
      "not-data-disabled:text-destructive",
      "data-disabled:text-foreground data-disabled:opacity-50",
      "data-ending-style:opacity-100",
      "data-starting-style:opacity-0",
    ],
  },
  variants: {
    size: {
      small: {
        control: "h-8 px-2 text-xs",
      },
      medium: {
        control: "h-9 px-2.5 text-sm",
      },
      large: {
        control: "h-10 px-3 text-base",
      },
    },
  },
  defaultVariants: {
    size: "medium",
  },
});

type FieldVariantProps = VariantProps<typeof field>;

export { field };
export type { FieldVariantProps };
