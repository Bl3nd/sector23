import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const combobox = tv({
  slots: {
    label: "text-sm font-medium text-foreground",
    icon: [
      "transition-transform duration-150 ease-emphasized",
      "in-data-popup-open:rotate-180",
      "data-popup-open:rotate-180",
      "motion-reduce:transition-none",
      "[&>svg]:pointer-events-none",
    ],
    controlGroup: "flex flex-col gap-1.5 will-change-transform",
    input: [
      "size-full font-normal text-foreground transition-[border-color,box-shadow,opacity] duration-150 ease-default outline-none",
      "not-in-data-[slot=combobox-input-group]:rounded-md not-in-data-[slot=combobox-input-group]:border not-in-data-[slot=combobox-input-group]:border-input not-in-data-[slot=combobox-input-group]:shadow-md",
      "placeholder:text-muted-foreground",
      "not-in-data-[slot=combobox-input-group]:focus-visible:border-ring not-in-data-[slot=combobox-input-group]:focus-visible:ring-3 not-in-data-[slot=combobox-input-group]:focus-visible:ring-ring/40",
      "in-data-[slot=combobox-input-group]:flex-1",
      "not-in-data-disabled:data-disabled:opacity-50",
      "not-in-data-[slot=combobox-input-group]:not-data-disabled:data-invalid:border-destructive",
      "not-in-data-[slot=combobox-input-group]:focus-visible:data-invalid:ring-destructive/40",
      "any-pointer-coarse:text-base",
    ],
    inputGroup: [
      "relative flex cursor-text flex-wrap items-center rounded-md border border-input shadow-md transition-[border-color,box-shadow,opacity] duration-150 ease-default",
      "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/40",
      "data-disabled:cursor-default data-disabled:opacity-50",
      "not-data-disabled:data-invalid:border-destructive",
      "focus-within:data-invalid:ring-destructive/40",
    ],
    inputGroupActions: "absolute bottom-0 flex h-full items-center justify-center gap-1",
    clear: [
      "flex items-center justify-center rounded-xs p-0.5 text-foreground transition-[color,background-color,opacity] duration-150 ease-default",
      "not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground",
      "not-in-data-disabled:data-disabled:opacity-50",
      "[&>svg]:pointer-events-none",
    ],
    trigger: [
      "flex items-center justify-center rounded-xs p-0.5 text-foreground transition-[color,background-color,opacity] duration-150 ease-default",
      "not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground",
      "not-in-data-disabled:data-disabled:opacity-50",
      "not-data-disabled:data-popup-open:bg-accent not-data-disabled:data-popup-open:text-accent-foreground",
    ],
    chips: "flex flex-wrap items-center gap-1 py-1",
    chip: "flex cursor-default items-center justify-center gap-2 rounded-xs border border-border bg-accent py-0.5 text-accent-foreground shadow-sm select-none",
    chipRemove: [
      "flex items-center justify-center text-muted-foreground transition-[color,opacity] duration-150 ease-default",
      "hover:text-accent-foreground",
      "data-disabled:pointer-events-none data-disabled:opacity-50",
    ],
    list: "flex max-h-(--available-height) flex-col p-1 data-empty:p-0",
    portal: "",
    backdrop: [
      "fixed inset-0 min-h-dvh bg-black/20 transition-[background-color,opacity] duration-150 ease-emphasized",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "supports-[-webkit-touch-callout:none]:absolute",
      "dark:bg-black/50",
    ],
    positioner: "outline-none",
    popup: [
      "relative min-w-(--anchor-width) origin-(--transform-origin) rounded-lg border border-border bg-popover font-normal text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 ease-emphasized outline-none",
      "data-ending-style:opacity-0",
      "data-instant:duration-0",
      "data-starting-style:opacity-0",
      "motion-safe:data-ending-style:scale-95",
      "motion-safe:data-starting-style:scale-95",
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
    status: "flex items-center gap-2 text-muted-foreground empty:min-h-0 empty:p-0",
    empty: "flex items-center gap-2 text-muted-foreground empty:min-h-0 empty:p-0",
    row: "",
    item: [
      "flex items-center gap-2 rounded-sm transition-opacity duration-150 ease-default will-change-transform outline-none select-none",
      "data-disabled:opacity-50",
      "data-highlighted:bg-accent data-highlighted:text-accent-foreground",
    ],
    itemIndicator: "ms-auto [&>svg]:pointer-events-none",
    group: "flex flex-col not-last:mb-1.5 [[hidden]]:hidden",
    groupLabel: "py-0.5 text-xs leading-relaxed tracking-wide text-muted-foreground uppercase",
    separator: [
      "bg-border",
      "data-[orientation=horizontal]:my-px data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
      "data-[orientation=vertical]:mx-px data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
    ],
  },
  variants: {
    size: {
      small: {
        icon: "[&>svg:not([class*='size-'])]:size-3.5",
        input: [
          "text-xs",
          "not-in-data-[slot=combobox-input-group]:h-8 not-in-data-[slot=combobox-input-group]:px-2",
        ],
        inputGroup: [
          "min-h-8 ps-2 pe-2",
          "has-data-[slot=combobox-trigger]:pe-8",
          "has-data-[slot=combobox-clear]:has-data-[slot=combobox-trigger]:pe-13",
        ],
        inputGroupActions: "inset-e-1.5",
        clear: "[&>svg:not([class*='size-'])]:size-3.5",
        chip: "ps-2 pe-1 text-xs",
        chipRemove: "[&>svg:not([class*='size-'])]:size-3",
        status: "min-h-8 px-3 py-2 text-xs",
        empty: "min-h-8 px-3 py-2 text-xs",
        item: "min-h-8 ps-2 pe-1.5 text-xs",
        itemIndicator: "[&>svg:not([class*='size-'])]:size-3",
        groupLabel: "px-2",
      },
      medium: {
        icon: "[&>svg:not([class*='size-'])]:size-4",
        input: [
          "text-sm",
          "not-in-data-[slot=combobox-input-group]:h-9 not-in-data-[slot=combobox-input-group]:px-2.5",
        ],
        inputGroup: [
          "min-h-9 ps-2.5 pe-2.5",
          "has-data-[slot=combobox-trigger]:pe-9",
          "has-data-[slot=combobox-clear]:has-data-[slot=combobox-trigger]:pe-15",
        ],
        inputGroupActions: "inset-e-2",
        clear: "[&>svg:not([class*='size-'])]:size-4",
        chip: "ps-2.5 pe-1.5 text-sm",
        chipRemove: "[&>svg:not([class*='size-'])]:size-3.5",
        status: "min-h-9 px-3.5 py-2.5 text-sm",
        empty: "min-h-9 px-3.5 py-2.5 text-sm",
        item: "min-h-9 ps-2.5 pe-2 text-sm",
        itemIndicator: "[&>svg:not([class*='size-'])]:size-3.5",
        groupLabel: "px-2.5",
      },
      large: {
        icon: "[&>svg:not([class*='size-'])]:size-4.5",
        input: [
          "text-base",
          "not-in-data-[slot=combobox-input-group]:h-10 not-in-data-[slot=combobox-input-group]:px-3",
        ],
        inputGroup: [
          "min-h-10 ps-3 pe-3",
          "has-data-[slot=combobox-trigger]:pe-10",
          "has-data-[slot=combobox-clear]:has-data-[slot=combobox-trigger]:pe-17",
        ],
        inputGroupActions: "inset-e-2.5",
        clear: "[&>svg:not([class*='size-'])]:size-4.5",
        chip: "ps-3 pe-2 text-base",
        chipRemove: "[&>svg:not([class*='size-'])]:size-4",
        status: "min-h-10 px-4 py-3 text-base",
        empty: "min-h-10 px-4 py-3 text-base",
        item: "min-h-10 ps-3 pe-2.5 text-base",
        itemIndicator: "[&>svg:not([class*='size-'])]:size-4.5",
        groupLabel: "px-3",
      },
    },
  },
  defaultVariants: {
    size: "medium",
  },
});

type ComboboxVariantProps = VariantProps<typeof combobox>;

export { combobox };
export type { ComboboxVariantProps };
