import { tv } from "tailwind-variants";

const separator = tv({
  base: [
    "bg-border",
    "data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
    "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
  ],
});

export { separator };
