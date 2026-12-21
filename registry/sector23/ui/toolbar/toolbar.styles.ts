import { tv } from "tailwind-variants";

const toolbar = tv({
  slots: {
    root: [
      "flex h-9 items-center gap-1 rounded-lg border border-border bg-card p-1",
      "data-[orientation=horizontal]:flex-row",
      "data-[orientation=vertical]:h-full data-[orientation=vertical]:flex-col",
    ],
    button: "",
    link: [
      "line-clamp-1 rounded-xs text-sm text-muted-foreground transition-colors duration-150 ease-default outline-none",
      "hover:text-card-foreground",
      "focus-visible:ring-3 focus-visible:ring-ring/40",
      "active:text-card-foreground",
    ],
    input: [
      "rounded-sm shadow-none",
      "data-[orientation=horizontal]:h-full data-[orientation=horizontal]:flex-1",
    ],
    group: [
      "flex h-full items-center gap-0",
      "**:data-slot:rounded-sm! **:data-slot:border-transparent **:data-slot:shadow-none",
      "data-[orientation=horizontal]:flex-row data-[orientation=horizontal]:**:data-slot:h-full!",
      "data-[orientation=vertical]:flex-col",
    ],
    separator: [
      "bg-border",
      "data-[orientation=horizontal]:my-0.5 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
      "data-[orientation=vertical]:mx-0.5 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
    ],
  },
});

export { toolbar };
