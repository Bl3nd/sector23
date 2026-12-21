import { tv } from "tailwind-variants";

const meter = tv({
  slots: {
    root: "grid grid-cols-[1fr_auto] gap-y-1.5",
    track: "col-span-full h-1 w-full overflow-hidden rounded-full bg-muted",
    indicator: [
      "bg-primary transition-[width] duration-200 ease-emphasized",
      "motion-reduce:transition-none",
    ],
    value: "text-end text-sm text-foreground tabular-nums",
    label: "text-sm font-medium text-foreground",
  },
});

export { meter };
