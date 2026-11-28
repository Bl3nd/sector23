import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const button = tv({
  base: [
    "inline-flex shrink-0 transform-gpu items-center justify-center gap-2 rounded-md border font-medium whitespace-nowrap shadow-md transition-[color,background-color,border-color,box-shadow,opacity,scale] duration-150 ease-default will-change-transform outline-none select-none",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
    "motion-safe:active:not-aria-[haspopup]:scale-98",
    "data-disabled:pointer-events-none data-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    "[&>span]:inline-flex [&>span]:items-center [&>span]:gap-2",
  ],
  variants: {
    variant: {
      primary: [
        "border-transparent bg-primary text-primary-foreground",
        "hover:bg-primary/90",
        "data-popup-open:bg-primary/80",
      ],
      secondary: [
        "border-transparent bg-secondary text-secondary-foreground",
        "hover:bg-secondary/90",
        "data-popup-open:bg-secondary/80",
      ],
      destructive: [
        "border-transparent bg-destructive text-destructive-foreground",
        "hover:bg-destructive/90",
        "data-popup-open:bg-destructive/80",
      ],
      outline: [
        "border-border bg-transparent text-foreground",
        "hover:bg-accent hover:text-accent-foreground",
        "data-popup-open:bg-accent data-popup-open:text-accent-foreground",
      ],
      ghost: [
        "border-transparent bg-transparent text-foreground shadow-none",
        "hover:bg-accent hover:text-accent-foreground",
        "data-popup-open:bg-accent data-popup-open:text-accent-foreground",
      ],
    },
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
    variant: "primary",
    size: "medium",
  },
});

type ButtonVariantProps = VariantProps<typeof button>;

export { button };
export type { ButtonVariantProps };
