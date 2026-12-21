import { tv } from "tailwind-variants";

const checkbox = tv({
  slots: {
    root: [
      "flex size-4.5 shrink-0 items-center justify-center rounded-sm border shadow-sm transition-[color,background-color,border-color,box-shadow,opacity] duration-150 ease-default outline-none",
      "focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-checked:bg-primary data-checked:text-primary-foreground",
      "data-disabled:opacity-50",
      "data-indeterminate:bg-primary data-indeterminate:text-primary-foreground",
      "focus-visible:data-invalid:ring-destructive/40",
      "data-unchecked:border-input",
      "[[data-checked],[data-indeterminate]]:border-primary",
      "focus-visible:[[data-checked],[data-unchecked],[data-indeterminate]]:border-ring",
      "not-data-disabled:data-invalid:[[data-checked],[data-unchecked],[data-indeterminate]]:border-destructive",
    ],
    indicator: [
      "flex transition-[opacity,scale] duration-200 ease-emphasized",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "data-unchecked:opacity-0",
      "motion-safe:data-unchecked:scale-95",
      "motion-safe:data-ending-style:scale-95",
      "motion-safe:data-starting-style:scale-95",
      "motion-reduce:transition-opacity",
      "[&_svg]:shrink-0",
      "[&_svg:not([class*='size-'])]:size-3.5",
    ],
  },
});

export { checkbox };
