import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const dialog = tv({
  slots: {
    trigger: "",
    portal: "",
    backdrop: [
      "fixed inset-0 min-h-dvh bg-black/20 transition-[background-color,opacity] duration-150 ease-emphasized",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "supports-[-webkit-touch-callout:none]:absolute",
      "dark:bg-black/50",
    ],
    viewport: "fixed inset-0",
    popup: [
      "group/popup flex min-h-0 w-full duration-150 ease-emphasized outline-none",
      "in-data-[slot=dialog-viewport]:relative",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
    ],
    header: "grid grid-cols-[1fr_auto] items-center gap-y-1",
    title: "text-sm leading-tight font-medium",
    description: "col-span-full text-sm leading-tight text-muted-foreground",
    footer: "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
    close: [
      "in-data-[slot=dialog-header]:col-start-2 in-data-[slot=dialog-header]:row-start-1 in-data-[slot=dialog-header]:size-4! in-data-[slot=dialog-header]:p-0.5!",
      "in-data-[slot=dialog-header]:active:scale-100!",
      "in-data-[slot=dialog-header]:[&_svg]:size-3!",
    ],
  },
  variants: {
    outside: {
      false: {
        viewport: "flex items-center justify-center overflow-hidden",
        popup: [
          "scale-[calc(1-0.1*var(--nested-dialogs))] flex-col gap-3 rounded-lg border border-border bg-popover p-3 text-popover-foreground shadow-lg transition-[top,opacity,scale]",
          "not-in-data-[slot=dialog-viewport]:fixed not-in-data-[slot=dialog-viewport]:top-[calc(50%+1.25rem*var(--nested-dialogs))] not-in-data-[slot=dialog-viewport]:left-1/2 not-in-data-[slot=dialog-viewport]:max-w-[calc(100vw-3rem)] not-in-data-[slot=dialog-viewport]:-translate-x-1/2 not-in-data-[slot=dialog-viewport]:-translate-y-1/2",
          "after:pointer-events-none after:absolute after:inset-0 after:bg-black/5 after:opacity-0 after:transition-opacity after:duration-150 after:ease-emphasized",
          "in-data-[slot=dialog-viewport]:w-[min(40rem,calc(100vw-3rem))] in-data-[slot=dialog-viewport]:max-w-full",
          "motion-safe:data-ending-style:scale-95",
          "motion-safe:not-in-data-[slot=dialog-viewport]:data-ending-style:top-[calc(50%+0.25rem+1.25rem*var(--nested-dialogs))]",
          "data-nested-dialog-open:after:opacity-100",
          "motion-safe:data-starting-style:scale-95",
          "motion-safe:not-in-data-[slot=dialog-viewport]:data-starting-style:top-[calc(50%+0.25rem+1.25rem*var(--nested-dialogs))]",
          "sm:w-md",
        ],
      },
      true: {
        viewport: "grid place-items-center px-4 py-12 xl:py-6",
        popup: [
          "pointer-events-none relative h-full max-w-6xl justify-center transition-opacity",
          "xl:max-w-none",
        ],
      },
    },
  },
  defaultVariants: {
    outside: false,
  },
});

type DialogVariantProps = VariantProps<typeof dialog>;

export { dialog };
export type { DialogVariantProps };
