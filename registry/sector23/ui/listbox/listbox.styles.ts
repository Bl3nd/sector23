import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const listbox = tv({
  slots: {
    label: "text-sm font-medium text-foreground select-none",
    list: "outline-none",
    item: [
      "flex items-center gap-2 rounded-md border border-transparent transition-[border-color,box-shadow,opacity] duration-150 ease-default outline-none select-none",
      "hover:bg-accent hover:text-accent-foreground",
      "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-disabled:pointer-events-none data-disabled:opacity-50",
      "data-selected:not-has-data-[slot=listbox-item-indicator]:bg-accent data-selected:not-has-data-[slot=listbox-item-indicator]:text-accent-foreground",
    ],
    itemIndicator: [
      "ms-auto flex shrink-0 items-center justify-center transition-[opacity,scale] duration-200 ease-emphasized",
      "not-data-selected:opacity-0",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "motion-safe:not-data-selected:scale-95",
      "motion-safe:data-ending-style:scale-95",
      "motion-safe:data-starting-style:scale-95",
      "motion-reduce:transition-opacity",
      "[&>svg]:pointer-events-none [&>svg]:shrink-0",
    ],
    group: "flex flex-col not-last:mb-1.5",
    groupLabel: "text-xs leading-relaxed tracking-wide text-muted-foreground uppercase",
  },
  variants: {
    size: {
      small: {
        item: "min-h-8 ps-2 pe-1.5 text-xs",
        itemIndicator: "[&>svg:not([class*='size-'])]:size-3",
      },
      medium: {
        item: "min-h-9 ps-2.5 pe-2 text-sm",
        itemIndicator: "[&>svg:not([class*='size-'])]:size-3.5",
      },
      large: {
        item: "min-h-10 ps-3 pe-2.5 text-base",
        itemIndicator: "[&>svg:not([class*='size-'])]:size-4",
      },
    },
  },
  defaultVariants: {
    size: "medium",
  },
});

type ListboxVariantProps = VariantProps<typeof listbox>;

export { listbox };
export type { ListboxVariantProps };
