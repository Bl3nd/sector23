import { tv } from "tailwind-variants";

const progress = tv({
  slots: {
    root: "grid! grid-cols-[1fr_auto] gap-y-1.5",
    track: [
      "col-span-full h-1 w-full overflow-hidden rounded-full bg-muted",
      "data-indeterminate:animate-pulse",
    ],
    indicator: [
      "bg-primary transition-[width,opacity] duration-200 ease-emphasized",
      "data-progressing:opacity-60",
    ],
    value: "text-end text-sm text-foreground tabular-nums",
    label: "text-sm font-medium text-foreground",
  },
});

export { progress };
