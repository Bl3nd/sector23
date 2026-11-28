import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const toggle = tv({
  base: [
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-border font-medium whitespace-nowrap text-foreground shadow-md transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-default outline-none select-none",
    "hover:bg-accent/90 hover:text-accent-foreground",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
    "data-disabled:pointer-events-none data-disabled:opacity-50",
    "data-pressed:bg-accent data-pressed:text-accent-foreground",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  variants: {
    size: {
      small: [
        "h-8 px-2 text-xs",
        "has-data-[inline=end]:pe-1.5",
        "has-data-[inline=start]:ps-1.5",
        "[&_svg:not([class*='size-'])]:size-3",
      ],
      medium: [
        "h-9 px-2.5 text-sm",
        "has-data-[inline=end]:pe-2",
        "has-data-[inline=start]:ps-2",
        "[&_svg:not([class*='size-'])]:size-3.5",
      ],
      large: [
        "h-10 px-3 text-base",
        "has-data-[inline=end]:pe-2.5",
        "has-data-[inline=start]:ps-2.5",
        "[&_svg:not([class*='size-'])]:size-4",
      ],
      "icon-small": "size-8 [&_svg:not([class*='size-'])]:size-4",
      "icon-medium": "size-9 [&_svg:not([class*='size-'])]:size-4.5",
      "icon-large": "size-10 [&_svg:not([class*='size-'])]:size-5",
    },
  },
  defaultVariants: {
    size: "medium",
  },
});

type ToggleVariantProps = VariantProps<typeof toggle>;

export { toggle };
export type { ToggleVariantProps };
