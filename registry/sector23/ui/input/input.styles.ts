import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const input = tv({
  base: [
    "inline-flex w-full min-w-0 items-center rounded-md border border-input font-normal text-foreground shadow-md transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-default outline-none",
    "file:rounded-sm file:bg-muted file:px-1 file:font-medium file:text-foreground",
    "placeholder:text-muted-foreground",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
    "data-disabled:cursor-default data-disabled:opacity-50",
    "not-data-disabled:data-invalid:border-destructive",
    "focus-visible:data-invalid:ring-destructive/40",
    "any-pointer-coarse:text-base",
    "[[type=file]]:py-1.75 [[type=file]]:text-muted-foreground",
  ],
  variants: {
    size: {
      small: "h-8 px-2 text-xs file:me-1.5 [[type=file]]:text-xs",
      medium: "h-9 px-2.5 text-sm file:me-2 [[type=file]]:text-sm",
      large: "h-10 px-3 text-base file:me-2.5 [[type=file]]:text-base",
    },
  },
  defaultVariants: {
    size: "medium",
  },
});

type InputVariantProps = VariantProps<typeof input>;

export { input };
export type { InputVariantProps };
