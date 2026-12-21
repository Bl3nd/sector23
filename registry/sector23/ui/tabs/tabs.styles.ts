import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const tabs = tv({
  slots: {
    root: "flex data-[orientation=horizontal]:flex-col data-[orientation=vertical]:flex-row",
    list: [
      "relative z-1 flex h-9 w-fit items-center",
      "data-[orientation=horizontal]:mb-1.5 data-[orientation=horizontal]:flex-row",
      "data-[orientation=vertical]:me-1.5 data-[orientation=vertical]:h-full data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
    ],
    tab: [
      "flex shrink-0 items-center justify-center gap-2 rounded-sm border border-transparent px-2.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-[color,background-color,border-color,opacity,box-shadow] duration-150 ease-default outline-none select-none",
      "hover:text-accent-foreground",
      "focus-visible:border-ring focus-visible:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/40",
      "has-data-[inline=end]:pe-2",
      "has-data-[inline=start]:ps-2",
      "data-active:text-accent-foreground",
      "data-disabled:pointer-events-none data-disabled:opacity-50",
      "data-[orientation=horizontal]:h-full",
      "data-[orientation=vertical]:h-9 data-[orientation=vertical]:w-full",
      "[&_svg]:pointer-events-none [&_svg]:shrink-0",
      "[&_svg:not([class*='size-'])]:size-3.5",
    ],
    indicator: "absolute inset-s-0 -z-1",
    panel: [
      "col-start-1 row-start-1 rounded-lg border border-border bg-card p-3 text-sm text-card-foreground duration-150 ease-default outline-none",
      "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-[orientation=vertical]:h-fit",
      "[[hidden]]:hidden",
    ],
  },
  variants: {
    variant: {
      default: {
        list: "rounded-lg border border-border p-1",
        indicator: [
          "h-(--active-tab-height) w-(--active-tab-width) rounded-sm border border-border bg-accent shadow-sm duration-150 ease-emphasized",
          "data-[orientation=horizontal]:translate-x-(--active-tab-left)",
          "data-[orientation=vertical]:inset-s-auto data-[orientation=vertical]:top-0 data-[orientation=vertical]:translate-y-(--active-tab-top)",
          "motion-safe:transition-[translate,width,box-shadow]",
          "motion-reduce:transition-none",
        ],
      },
      line: {
        list: "border-border data-[orientation=horizontal]:border-b data-[orientation=vertical]:border-e",
        indicator: [
          "bg-primary duration-150 ease-emphasized",
          "data-[orientation=horizontal]:bottom-0 data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-(--active-tab-width) data-[orientation=horizontal]:translate-x-(--active-tab-left)",
          "data-[orientation=vertical]:inset-s-auto data-[orientation=vertical]:inset-e-0 data-[orientation=vertical]:h-(--active-tab-height) data-[orientation=vertical]:w-0.5 data-[orientation=vertical]:translate-y-(--active-tab-top)",
          "motion-safe:transition-[translate,width]",
          "motion-reduce:transition-none",
        ],
      },
    },
    animated: {
      false: {
        panel: "transition-[border-color,box-shadow]",
      },
      true: {
        panel: [
          "overflow-clip transition-[border-color,box-shadow] duration-150 ease-default",
          "*:transition-[translate,opacity] *:duration-[200ms,150ms] *:ease-emphasized",
          "data-ending-style:*:opacity-0 data-starting-style:*:opacity-0",
          "motion-safe:data-ending-style:data-[activation-direction=down]:*:-translate-y-1/2",
          "motion-safe:data-starting-style:data-[activation-direction=down]:*:translate-y-1/2",
          "motion-safe:data-ending-style:data-[activation-direction=left]:*:translate-x-1/2",
          "motion-safe:data-starting-style:data-[activation-direction=left]:*:-translate-x-1/2",
          "motion-safe:data-ending-style:data-[activation-direction=right]:*:-translate-x-1/2",
          "motion-safe:data-starting-style:data-[activation-direction=right]:*:translate-x-1/2",
          "motion-safe:data-ending-style:data-[activation-direction=up]:*:translate-y-1/2",
          "motion-safe:data-starting-style:data-[activation-direction=up]:*:-translate-y-1/2",
        ],
      },
    },
  },
  defaultVariants: {
    variant: "default",
    animated: false,
  },
});

type TabsVariantProps = VariantProps<typeof tabs>;

export { tabs };
export type { TabsVariantProps };
