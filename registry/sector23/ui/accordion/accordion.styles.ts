import { tv } from "tailwind-variants";

const accordion = tv({
  slots: {
    root: "flex flex-col",
    item: "flex flex-col border-border not-last:border-b",
    header: "",
    trigger: [
      "group flex w-full shrink-0 items-start justify-between rounded-md border border-transparent py-2 transition-[border-color,box-shadow,opacity] duration-150 ease-default outline-none",
      "hover:underline hover:underline-offset-4",
      "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-disabled:pointer-events-none data-disabled:opacity-50",
      "[&_svg]:pointer-events-none [&_svg]:shrink-0",
      "[&_svg:not([class*='size-'])]:size-3.5",
    ],
    triggerContent: [
      "flex items-start gap-2 text-start text-sm font-medium text-foreground",
      "[&>svg]:mt-[calc((1.5lh-1.5rem)/2)]",
    ],
    triggerIcon: [
      "mt-[calc((1lh-1rem)/2)]",
      "[&>svg]:transition-transform [&>svg]:duration-150 [&>svg]:ease-emphasized",
      "motion-reduce:[&>svg]:transition-none",
      "group-data-panel-open:[&>svg:not([class*='rotate-'])]:rotate-180",
    ],
    panel: [
      "h-(--accordion-panel-height) overflow-hidden text-sm text-muted-foreground transition-[height,opacity] duration-150 ease-emphasized",
      "data-ending-style:h-0 data-ending-style:opacity-0",
      "data-starting-style:h-0 data-starting-style:opacity-0",
      "motion-reduce:transition-none",
    ],
    panelContent: "mb-2",
  },
});

export { accordion };
