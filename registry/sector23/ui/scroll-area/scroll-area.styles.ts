import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const scrollArea = tv({
  slots: {
    root: "",
    viewport: "h-full outline-none",
    content: "flex flex-col gap-3 p-3 text-sm leading-relaxed text-foreground",
    scrollbar: [
      "pointer-events-none relative m-px flex rounded-full bg-border opacity-0 transition-opacity duration-150 ease-default",
      "data-hovering:pointer-events-auto data-hovering:opacity-100",
      "data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0",
      "data-[orientation=horizontal]:h-1",
      "data-[orientation=vertical]:w-1",
    ],
    thumb: "w-full rounded-[inherit] bg-primary",
    corner: "",
  },
  variants: {
    gradient: {
      false: {
        viewport: [
          "border border-transparent",
          "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
        ],
      },
      true: {
        root: [
          "border border-transparent",
          "has-[>_:first-child:focus-visible]:border-ring has-[>_:first-child:focus-visible]:ring-3 has-[>_:first-child:focus-visible]:ring-ring/40",
        ],
        viewport:
          "mask-linear-[to_bottom,transparent_0,black_min(40px,var(--scroll-area-overflow-y-start)),black_calc(100%-min(40px,var(--scroll-area-overflow-y-end,40px))),transparent_100%] mask-no-repeat",
      },
    },
  },
  defaultVariants: {
    gradient: false,
  },
});

type ScrollAreaVariantProps = VariantProps<typeof scrollArea>;

export { scrollArea };
export type { ScrollAreaVariantProps };
