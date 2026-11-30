import { tv } from "tailwind-variants";

const otpField = tv({
  slots: {
    root: [
      "flex items-center gap-1.5 transition-opacity duration-150 ease-default",
      "data-disabled:opacity-50",
    ],
    input: [
      "size-9 rounded-md border border-input text-center text-sm font-normal text-foreground tabular-nums shadow-md transition-[border-color,box-shadow] duration-150 ease-default outline-none",
      "placeholder:text-muted-foreground",
      "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
      "not-data-disabled:data-invalid:border-destructive",
      "focus-visible:data-invalid:ring-destructive/40",
      "any-pointer-coarse:text-base",
    ],
    separator: [
      "bg-border",
      "data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-4.5",
      "data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
    ],
  },
});

export { otpField };
