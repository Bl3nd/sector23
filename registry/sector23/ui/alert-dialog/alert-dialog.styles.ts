import { tv } from "tailwind-variants";

const alertDialog = tv({
  slots: {
    trigger: "",
    portal: "",
    backdrop: [
      "fixed inset-0 min-h-dvh bg-black/20 backdrop-blur-xs transition-[background-color,opacity,backdrop-filter] duration-150 ease-emphasized",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "supports-[-webkit-touch-callout:none]:absolute",
      "dark:bg-black/50",
    ],
    viewport: "",
    popup: [
      "fixed top-[calc(50%+1.25rem*var(--nested-dialogs))] left-1/2 flex w-full max-w-[calc(100vw-3rem)] -translate-x-1/2 -translate-y-1/2 scale-[calc(1-0.1*var(--nested-dialogs))] flex-col gap-3 rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-lg transition-[top,opacity,scale] duration-150 ease-emphasized outline-none",
      "after:pointer-events-none after:absolute after:inset-0 after:bg-black/5 after:opacity-0 after:transition-opacity after:duration-150 after:ease-emphasized",
      "data-ending-style:opacity-0",
      "data-nested-dialog-open:after:opacity-100",
      "data-starting-style:opacity-0",
      "motion-safe:data-ending-style:top-[calc(50%+0.25rem+1.25rem*var(--nested-dialogs))] motion-safe:data-ending-style:scale-95",
      "motion-safe:data-starting-style:top-[calc(50%+0.25rem+1.25rem*var(--nested-dialogs))] motion-safe:data-starting-style:scale-95",
      "sm:w-lg",
    ],
    header: "grid grid-cols-[1fr_auto] items-center gap-y-1",
    title: "text-base leading-tight font-medium",
    description: "col-span-full text-sm leading-tight text-muted-foreground",
    footer: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
    close: [
      "in-data-[slot=dialog-header]:col-start-2 in-data-[slot=dialog-header]:row-start-1 in-data-[slot=dialog-header]:size-4! in-data-[slot=dialog-header]:p-0.5!",
      "in-data-[slot=dialog-header]:active:scale-100!",
      "in-data-[slot=dialog-header]:[&_svg]:size-3!",
    ],
  },
});

export { alertDialog };
