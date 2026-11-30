import { tv } from "tailwind-variants";

const toggleGroup = tv({
  base: "flex gap-1.5 data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col",
});

export { toggleGroup };
