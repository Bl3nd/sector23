import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const menubar = tv({
  base: [
    "flex items-center",
    "data-[orientation=horizontal]:flex-row",
    "data-[orientation=vertical]:h-full data-[orientation=vertical]:flex-col",
  ],
  variants: {
    outline: {
      false: "",
      true: [
        "h-9 rounded-lg border border-border p-1",
        "**:data-slot:rounded-sm! **:data-slot:shadow-none",
        "data-[orientation=horizontal]:**:data-slot:h-full!",
        "data-[orientation=vertical]:**:data-slot:w-full!",
      ],
    },
  },
  defaultVariants: {
    outline: false,
  },
});

type MenubarVariantProps = VariantProps<typeof menubar>;

export { menubar };
export type { MenubarVariantProps };
