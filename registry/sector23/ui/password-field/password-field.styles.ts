import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const passwordField = tv({
  slots: {
    group: [
      "flex w-full items-center rounded-md border border-input font-normal text-foreground shadow-md transition-[border-color,box-shadow,opacity] duration-150 ease-default",
      "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/40",
      "data-disabled:opacity-50",
      "not-data-disabled:data-invalid:border-destructive",
      "has-[input:focus-visible]:data-invalid:ring-destructive/40",
    ],
    input: [
      "h-full min-w-0 flex-1 outline-none",
      "placeholder:text-muted-foreground",
      "any-pointer-coarse:text-base",
    ],
    toggle: [
      "grid shrink-0 place-items-center rounded-xs border border-transparent p-0.5 transition-[color,background-color,opacity] duration-150 ease-default outline-none",
      "hover:bg-accent hover:text-accent-foreground",
      "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-disabled:pointer-events-none",
      "not-in-data-disabled:data-disabled:opacity-50",
    ],
    toggleIndicator: [
      "col-start-1 row-start-1 transition-[opacity,scale] duration-200 ease-emphasized",
      "data-ending-style:scale-50 data-ending-style:opacity-0",
      "data-starting-style:scale-50 data-starting-style:opacity-0",
      "motion-reduce:transition-none",
      "[&>svg]:pointer-events-none [&>svg]:shrink-0",
    ],
  },
  variants: {
    size: {
      small: {
        group: "h-8 gap-1.5 ps-2 pe-1.5",
        input: "text-xs",
        toggleIndicator: "[&>svg:not([class*='size-'])]:size-3",
      },
      medium: {
        group: "h-9 gap-2 ps-2.5 pe-2",
        input: "text-sm",
        toggleIndicator: "[&>svg:not([class*='size-'])]:size-3.5",
      },
      large: {
        group: "h-10 gap-2.5 ps-3 pe-2",
        input: "text-base",
        toggleIndicator: "[&>svg:not([class*='size-'])]:size-4",
      },
    },
  },
  defaultVariants: {
    size: "medium",
  },
});

type PasswordFieldVariantProps = VariantProps<typeof passwordField>;

export { passwordField };
export type { PasswordFieldVariantProps };
