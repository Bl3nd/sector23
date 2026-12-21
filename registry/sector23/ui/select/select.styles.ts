import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const select = tv({
  slots: {
    label: "text-sm font-medium text-foreground select-none",
    trigger: [
      "flex shrink-0 items-center justify-between rounded-md border border-input leading-none font-normal whitespace-nowrap text-foreground shadow-md transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-default will-change-transform outline-none select-none",
      "hover:bg-accent hover:text-accent-foreground",
      "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-disabled:pointer-events-none data-disabled:opacity-50",
      "not-data-disabled:data-invalid:border-destructive",
      "focus-visible:data-invalid:ring-destructive/40",
      "data-popup-open:bg-accent data-popup-open:text-accent-foreground",
    ],
    value: "data-placeholder:text-muted-foreground",
    icon: "[&>svg]:pointer-events-none [&>svg]:shrink-0",
    backdrop: [
      "fixed inset-0 min-h-dvh bg-black/20 transition-[background-color,opacity] duration-150 ease-emphasized",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "supports-[-webkit-touch-callout:none]:absolute",
      "dark:bg-black/50",
    ],
    portal: "",
    positioner: "outline-none select-none",
    popup: [
      "group/popup relative min-w-(--anchor-width) origin-(--transform-origin) overflow-clip rounded-lg border border-border bg-popover bg-clip-padding text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 ease-emphasized outline-none",
      "data-ending-style:opacity-0",
      "data-instant:duration-0",
      "data-starting-style:opacity-0",
      "motion-safe:data-ending-style:scale-95",
      "motion-safe:data-starting-style:scale-95",
      "data-[side=none]:min-w-[calc(var(--anchor-width)+0.5rem)] data-[side=none]:translate-y-px",
      "data-[side=none]:data-ending-style:scale-100 data-[side=none]:data-ending-style:opacity-100 data-[side=none]:data-ending-style:transition-none",
      "data-[side=none]:data-starting-style:scale-100 data-[side=none]:data-starting-style:opacity-100 data-[side=none]:data-starting-style:transition-none",
    ],
    inputContainer: [
      "flex flex-1 rounded-t-[inherit] border-b border-input outline-none",
      "has-[[data-slot=select-input][data-highlighted]]:inset-ring-3 has-[[data-slot=select-input][data-highlighted]]:inset-ring-ring/40",
    ],
    input: [
      "flex w-full min-w-0 items-center bg-transparent text-foreground outline-none",
      "placeholder:text-muted-foreground",
      "any-pointer-coarse:text-base",
    ],
    clear: [
      "flex shrink-0 items-center justify-center text-muted-foreground transition-colors duration-150 ease-default",
      "hover:text-foreground",
      "data-disabled:pointer-events-none data-disabled:opacity-50",
      "[&>svg]:shrink-0",
    ],
    empty: "flex items-center text-muted-foreground",
    list: [
      "relative flex max-h-(--available-height) flex-col p-1 outline-none",
      "in-data-[slot=scroll-area]:max-h-none",
      "not-has-[>:not([hidden])]:p-0",
      "group-has-data-[slot=select-empty]/popup:p-0",
    ],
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
    item: [
      "flex items-center gap-2 rounded-sm transition-opacity duration-150 ease-default will-change-transform outline-none select-none",
      "data-disabled:opacity-50",
      "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
    ],
    itemText: "font-normal text-foreground",
    itemIndicator: "ms-auto [&>svg]:pointer-events-none",
    group: "flex flex-col not-last:mb-1.5 [[hidden]]:hidden",
    groupLabel: "py-0.5 text-xs leading-relaxed tracking-wide text-muted-foreground uppercase",
    scrollUpArrow: [
      "top-0 z-1 flex h-4 w-full cursor-default items-center justify-center border-b border-border bg-popover text-center text-xs text-popover-foreground",
      "before:absolute before:left-0 before:size-full before:content-['']",
      "data-[side=none]:before:-top-full",
      "[&>svg:not([class*='size-'])]:size-4",
    ],
    scrollDownArrow: [
      "bottom-0 z-1 flex h-4 w-full cursor-default items-center justify-center border-t border-border bg-popover text-center text-xs text-popover-foreground",
      "before:absolute before:left-0 before:size-full before:content-['']",
      "data-[side=none]:before:-bottom-full",
      "[&>svg:not([class*='size-'])]:size-4",
    ],
    separator: [
      "bg-border",
      "not-has-[~:not([hidden]):not([data-slot=select-separator])]:hidden",
      "group-has-data-[slot=select-empty]/popup:hidden",
      "first:hidden",
      "data-[orientation=horizontal]:my-px data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
      "data-[orientation=vertical]:mx-px data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
      "[[data-slot=select-separator]+&]:hidden",
      "[[hidden]+&]:hidden",
    ],
  },
  variants: {
    size: {
      small: {
        trigger: "min-h-8 ps-2 text-xs has-data-[slot=select-icon]:pe-1.5",
        icon: "[&>svg:not([class*='size-'])]:size-3",
        inputContainer: "min-h-8 px-1",
        input: "ps-2 pe-1.5 text-xs",
        clear: "size-8 [&>svg:not([class*='size-'])]:size-3",
        empty: "h-8 px-2 text-xs",
        item: "min-h-8 ps-2 pe-1.5",
        itemText: "text-xs",
        itemIndicator: "[&>svg:not([class*='size-'])]:size-3",
        groupLabel: "px-2",
      },
      medium: {
        trigger: "min-h-9 ps-2.5 text-sm has-data-[slot=select-icon]:pe-2",
        icon: "[&>svg:not([class*='size-'])]:size-3.5",
        inputContainer: "min-h-9 px-1.5",
        input: "ps-2.5 pe-2 text-sm",
        clear: "size-9 [&>svg:not([class*='size-'])]:size-3.5",
        empty: "h-9 px-2.5 text-sm",
        item: "min-h-9 ps-2.5 pe-2",
        itemText: "text-sm",
        itemIndicator: "[&>svg:not([class*='size-'])]:size-3.5",
        groupLabel: "px-2.5",
      },
      large: {
        trigger: "min-h-10 ps-3 text-base has-data-[slot=select-icon]:pe-2.5",
        icon: "[&>svg:not([class*='size-'])]:size-4",
        inputContainer: "min-h-10 px-2",
        input: "ps-3 pe-2.5 text-base",
        clear: "size-10 [&>svg:not([class*='size-'])]:size-4",
        empty: "h-10 px-3 text-base",
        item: "min-h-10 ps-3 pe-2.5",
        itemText: "text-base",
        itemIndicator: "[&>svg:not([class*='size-'])]:size-4",
        groupLabel: "px-3",
      },
    },
  },
  defaultVariants: {
    size: "medium",
  },
});

type SelectVariantProps = VariantProps<typeof select>;

export { select };
export type { SelectVariantProps };
