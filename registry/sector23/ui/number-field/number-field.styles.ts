import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const numberField = tv({
  slots: {
    root: "flex flex-col gap-1.5",
    scrubArea: [
      "data-disabled:cursor-default!",
      "data-[direction=horizontal]:cursor-ew-resize",
      "data-[direction=vertical]:cursor-ns-resize",
      "data-disabled:[&>label]:cursor-default!",
      "data-[direction=horizontal]:[&>label]:cursor-ew-resize",
      "data-[direction=vertical]:[&>label]:cursor-ns-resize",
    ],
    scrubAreaCursor: "drop-shadow-xs filter",
    group: [
      "flex w-full min-w-0 items-center overflow-clip rounded-md border border-input shadow-md transition-[border-color,box-shadow] duration-150 ease-default",
      "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/40",
      "data-disabled:border-input/50",
      "not-data-disabled:data-invalid:border-destructive",
      "focus-within:data-invalid:ring-destructive/40",
    ],
    decrement: [
      "flex shrink-0 items-center justify-center bg-transparent text-foreground transition-[color,background-color,opacity] duration-150 ease-default will-change-transform",
      "hover:bg-accent hover:text-accent-foreground",
      "data-disabled:pointer-events-none data-disabled:opacity-50",
      "[&>svg]:pointer-events-none [&>svg]:shrink-0",
    ],
    input: [
      "inline-flex size-full bg-transparent text-center font-normal text-foreground tabular-nums transition-opacity duration-150 ease-default outline-none",
      "placeholder:text-muted-foreground",
      "data-disabled:opacity-50",
      "any-pointer-coarse:text-base",
    ],
    increment: [
      "flex shrink-0 items-center justify-center bg-transparent text-foreground transition-[color,background-color,opacity] duration-150 ease-default will-change-transform",
      "hover:bg-accent hover:text-accent-foreground",
      "data-disabled:pointer-events-none data-disabled:opacity-50",
      "[&>svg]:pointer-events-none [&>svg]:shrink-0",
    ],
  },
  variants: {
    size: {
      small: {
        group: "h-8",
        decrement: "size-8 [&>svg:not([class*='size-'])]:size-4",
        input: "text-xs",
        increment: "size-8 [&>svg:not([class*='size-'])]:size-4",
      },
      medium: {
        group: "h-9",
        decrement: "size-9 [&>svg:not([class*='size-'])]:size-4.5",
        input: "text-sm",
        increment: "size-9 [&>svg:not([class*='size-'])]:size-4.5",
      },
      large: {
        group: "h-10",
        decrement: "size-10 [&>svg:not([class*='size-'])]:size-5",
        input: "text-base",
        increment: "size-10 [&>svg:not([class*='size-'])]:size-5",
      },
    },
  },
  defaultVariants: {
    size: "medium",
  },
});

type NumberFieldVariantProps = VariantProps<typeof numberField>;

export { numberField };
export type { NumberFieldVariantProps };
