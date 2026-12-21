import { tv } from "tailwind-variants";

const radioGroup = tv({
  slots: {
    group: "flex flex-col gap-1.5",
    root: [
      "flex size-4.5 items-center justify-center rounded-full border shadow-sm transition-[background-color,border-color,box-shadow,opacity] duration-150 ease-default outline-none",
      "focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-checked:bg-primary",
      "data-disabled:opacity-50",
      "focus-visible:not-data-disabled:data-invalid:ring-destructive/40",
      "data-unchecked:border-input",
      "focus-visible:[[data-checked],[data-unchecked]]:border-ring",
      "not-data-disabled:data-invalid:[[data-checked],[data-unchecked]]:border-destructive",
    ],
    indicator: [
      "size-2.5 rounded-[inherit] transition-[opacity,scale] duration-200 ease-emphasized",
      "data-checked:bg-primary-foreground",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "motion-safe:data-ending-style:scale-95",
      "motion-safe:data-starting-style:scale-95",
      "motion-reduce:transition-opacity",
    ],
  },
});

export { radioGroup };
