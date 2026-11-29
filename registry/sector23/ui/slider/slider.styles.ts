import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const slider = tv({
  slots: {
    root: [
      "grid! grid-cols-[1fr_auto]",
      "data-[orientation=horizontal]:gap-y-1.5",
      "data-[orientation=vertical]:grid-rows-[1fr_auto] data-[orientation=vertical]:gap-x-1.5",
    ],
    label: "text-sm font-medium text-foreground select-none",
    value: [
      "self-end text-end text-sm text-foreground tabular-nums transition-[color,opacity] duration-150 ease-default",
      "data-disabled:opacity-50",
      "not-data-disabled:data-invalid:text-destructive",
    ],
    control: [
      "flex touch-none items-center transition-opacity duration-150 ease-default select-none",
      "data-disabled:opacity-50",
      "data-[orientation=horizontal]:col-span-full",
      "data-[orientation=vertical]:col-start-2 data-[orientation=vertical]:row-span-full",
    ],
    track: [
      "rounded-full bg-muted select-none",
      "data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full",
      "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1",
    ],
    indicator: "rounded-[inherit] bg-primary select-none",
    thumb: [
      "rounded-full border border-input bg-primary transition-[background-color,border-color,box-shadow] duration-150 ease-default select-none",
      "has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/40",
      "not-data-disabled:data-invalid:border-destructive",
      "has-focus-visible:data-invalid:ring-destructive/40",
    ],
  },
  variants: {
    size: {
      small: {
        control: "data-[orientation=horizontal]:py-1.5 data-[orientation=vertical]:px-1.5",
        thumb: "size-4",
      },
      medium: {
        control: "data-[orientation=horizontal]:py-1.75 data-[orientation=vertical]:px-1.75",
        thumb: "size-4.5",
      },
      large: {
        control: "data-[orientation=horizontal]:py-2 data-[orientation=vertical]:px-2",
        thumb: "size-5",
      },
    },
  },
  defaultVariants: {
    size: "medium",
  },
});

type SliderVariantProps = VariantProps<typeof slider>;

export { slider };
export type { SliderVariantProps };
