import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const navigationMenu = tv({
  slots: {
    root: [
      "group/navigation-menu min-w-max",
      "in-data-[slot=navigation-menu-content]:flex in-data-[slot=navigation-menu-content]:min-w-0 in-data-[slot=navigation-menu-content]:flex-col in-data-[slot=navigation-menu-content]:gap-3",
      "in-data-[slot=navigation-menu-content]:sm:flex-row",
    ],
    list: [
      "flex w-full list-none items-stretch",
      "group-data-[orientation=horizontal]/navigation-menu:flex-row",
      "group-data-[orientation=vertical]/navigation-menu:flex-col",
    ],
    item: "w-full",
    trigger: [
      "relative flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent bg-transparent font-medium whitespace-nowrap text-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-default outline-none select-none",
      "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-disabled:pointer-events-none data-disabled:opacity-50",
    ],
    icon: [
      "flex items-center justify-center transition-transform duration-150 ease-emphasized",
      "data-popup-open:rotate-180",
      "motion-reduce:transition-none",
      "[&>svg]:pointer-events-none [&>svg]:shrink-0",
    ],
    content: [
      "h-full w-(--available-width) p-3 transition-[translate,opacity] duration-[200ms,150ms] ease-emphasized",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "motion-safe:data-ending-style:data-[activation-direction=down]:-translate-y-1/2",
      "motion-safe:data-starting-style:data-[activation-direction=down]:translate-y-1/2",
      "motion-safe:data-ending-style:data-[activation-direction=left]:translate-x-1/2",
      "motion-safe:data-starting-style:data-[activation-direction=left]:-translate-x-1/2",
      "motion-safe:data-ending-style:data-[activation-direction=right]:-translate-x-1/2",
      "motion-safe:data-starting-style:data-[activation-direction=right]:translate-x-1/2",
      "motion-safe:data-ending-style:data-[activation-direction=up]:translate-y-1/2",
      "motion-safe:data-starting-style:data-[activation-direction=up]:-translate-y-1/2",
      "sm:w-max",
    ],
    link: [
      "flex shrink-0 items-center justify-center rounded-md border border-transparent bg-transparent font-medium whitespace-nowrap text-foreground transition-[color,background-color,border-color,box-shadow] duration-150 ease-default outline-none select-none",
      "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
      "in-data-[slot=navigation-menu-content]:block in-data-[slot=navigation-menu-content]:h-full in-data-[slot=navigation-menu-content]:w-full in-data-[slot=navigation-menu-content]:whitespace-normal",
    ],
    backdrop: [
      "fixed inset-0 min-h-dvh bg-black/20 transition-[background-color,opacity] duration-150 ease-emphasized",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "supports-[-webkit-touch-callout:none]:absolute",
      "dark:bg-black/50",
    ],
    portal: "",
    positioner: [
      "h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-150 ease-emphasized",
      "before:absolute before:content-['']",
      "data-instant:duration-0",
      "data-[side=bottom]:before:-top-2.5 data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5",
      "data-[side=left]:before:top-0 data-[side=left]:before:-right-2.5 data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5",
      "data-[side=right]:before:top-0 data-[side=right]:before:bottom-0",
      "data-[side=right]:before:-left-2.5 data-[side=right]:before:w-2.5",
      "data-[side=top]:before:right-0 data-[side=top]:before:-bottom-2.5 data-[side=top]:before:left-0 data-[side=top]:before:h-2.5",
    ],
    popup: [
      "relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) rounded-lg border border-border bg-popover text-popover-foreground shadow-lg transition-[width,height,opacity,scale] duration-150 ease-emphasized outline-none",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "motion-safe:data-ending-style:scale-95",
      "motion-safe:data-starting-style:scale-95",
    ],
    viewport: "relative size-full overflow-hidden",
    arrow: [
      "relative block h-1.5 w-3 overflow-clip transition-[left,right] duration-150 ease-emphasized",
      "before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:-translate-x-1/2 before:translate-y-1/2 before:rotate-45 before:border before:border-border before:bg-popover before:will-change-transform before:content-['']",
      "data-[side=bottom]:-top-1.5",
      "data-[side=inline-end]:-inset-s-2.25 data-[side=inline-end]:-rotate-90",
      "data-[side=inline-start]:-inset-e-2.25 data-[side=inline-start]:rotate-90",
      "data-[side=left]:-right-2.25 data-[side=left]:rotate-90",
      "data-[side=right]:-left-2.25 data-[side=right]:-rotate-90",
      "data-[side=top]:-bottom-1.5 data-[side=top]:rotate-180",
    ],
  },
  variants: {
    variant: {
      default: {
        trigger: "hover:text-foreground/90 data-popup-open:text-foreground/80",
        link: "hover:text-foreground/80 data-active:text-foreground/80",
      },
      ghost: {
        trigger: [
          "hover:bg-accent hover:text-accent-foreground",
          "data-popup-open:bg-accent data-popup-open:text-accent-foreground",
        ],
        link: [
          "hover:bg-accent hover:text-accent-foreground",
          "data-active:bg-accent data-active:text-accent-foreground",
        ],
      },
    },
    size: {
      small: {
        trigger: "h-8 ps-2 pe-1.5 text-xs",
        icon: "[&>svg:not([class*='size-'])]:size-3",
        link: "h-8 px-2 text-xs in-data-[slot=navigation-menu-content]:py-2",
      },
      medium: {
        trigger: "h-9 ps-2.5 pe-2 text-sm",
        icon: "[&>svg:not([class*='size-'])]:size-3.5",
        link: "h-9 px-2.5 text-sm in-data-[slot=navigation-menu-content]:py-2.5",
      },
      large: {
        trigger: "h-10 ps-3 pe-2.5 text-base",
        icon: "[&>svg:not([class*='size-'])]:size-4",
        link: "h-10 px-3 text-base in-data-[slot=navigation-menu-content]:py-3",
      },
    },
  },
  defaultVariants: {
    variant: "default",
    size: "medium",
  },
});

type NavigationMenuVariantProps = VariantProps<typeof navigationMenu>;

export { navigationMenu };
export type { NavigationMenuVariantProps };
