import { tv } from "tailwind-variants";

const previewCard = tv({
  slots: {
    trigger: [
      "inline-flex shrink-0 items-center justify-center gap-1 rounded-md text-sm whitespace-nowrap text-foreground transition-[color,box-shadow] duration-150 ease-default outline-none",
      "hover:text-foreground/90",
      "focus-visible:ring-3 focus-visible:ring-ring/40",
      "data-popup-open:text-foreground/80",
      "[&>svg]:pointer-events-none [&>svg]:shrink-0",
      "[&>svg:not([class*='size-'])]:size-3.5",
    ],
    portal: "",
    backdrop: [
      "fixed inset-0 min-h-dvh bg-black/20 transition-[background-color,opacity] duration-150 ease-emphasized",
      "data-ending-style:opacity-0",
      "data-starting-style:opacity-0",
      "supports-[-webkit-touch-callout:none]:absolute",
      "dark:bg-black/50",
    ],
    positioner:
      "has-data-[slot=preview-card-viewport]:h-(--positioner-height) has-data-[slot=preview-card-viewport]:w-(--positioner-width) has-data-[slot=preview-card-viewport]:max-w-(--available-width) has-data-[slot=preview-card-viewport]:transition-[top,left,right,bottom,transform] has-data-[slot=preview-card-viewport]:duration-150 has-data-[slot=preview-card-viewport]:ease-emphasized",
    popup: [
      "relative h-(--popup-height,auto) w-(--popup-width,auto) origin-(--transform-origin) rounded-lg border border-border bg-popover text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 ease-emphasized outline-none",
      "not-has-data-[slot=preview-card-viewport]:p-3",
      "has-data-[slot=preview-card-viewport]:transition-[width,height,opacity,scale]",
      "data-ending-style:scale-95 data-ending-style:opacity-0",
      "data-starting-style:scale-95 data-starting-style:opacity-0",
    ],
    viewport: [
      "relative size-full overflow-clip p-(--viewport-padding)",
      "[--viewport-padding:0.75rem]",
      "data-[activation-direction~=down]:[&_[data-current][data-starting-style]]:-translate-y-1/2 data-[activation-direction~=down]:[&_[data-current][data-starting-style]]:opacity-0",
      "data-[activation-direction~=left]:[&_[data-current][data-starting-style]]:-translate-x-1/2 data-[activation-direction~=left]:[&_[data-current][data-starting-style]]:opacity-0",
      "data-[activation-direction~=right]:[&_[data-current][data-starting-style]]:translate-x-1/2 data-[activation-direction~=right]:[&_[data-current][data-starting-style]]:opacity-0",
      "data-[activation-direction~=up]:[&_[data-current][data-starting-style]]:translate-y-1/2 data-[activation-direction~=up]:[&_[data-current][data-starting-style]]:opacity-0",
      "data-[activation-direction~=down]:[&_[data-previous][data-ending-style]]:translate-y-1/2 data-[activation-direction~=down]:[&_[data-previous][data-ending-style]]:opacity-0",
      "data-[activation-direction~=left]:[&_[data-previous][data-ending-style]]:translate-x-1/2 data-[activation-direction~=left]:[&_[data-previous][data-ending-style]]:opacity-0",
      "data-[activation-direction~=right]:[&_[data-previous][data-ending-style]]:-translate-x-1/2 data-[activation-direction~=right]:[&_[data-previous][data-ending-style]]:opacity-0",
      "data-[activation-direction~=up]:[&_[data-previous][data-ending-style]]:-translate-y-1/2 data-[activation-direction~=up]:[&_[data-previous][data-ending-style]]:opacity-0",
      "**:[[data-current],[data-previous]]:w-[calc(var(--popup-width)-2*var(--viewport-padding))] **:[[data-current],[data-previous]]:translate-x-0 **:[[data-current],[data-previous]]:opacity-100 **:[[data-current],[data-previous]]:transition-[translate,opacity] **:[[data-current],[data-previous]]:duration-[200ms,150ms] **:[[data-current],[data-previous]]:ease-emphasized",
    ],
    arrow: [
      "relative block h-1.5 w-3 overflow-clip transition-[left] duration-150 ease-emphasized",
      "before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:transform-[translate(-50%,50%)_rotate(45deg)] before:border before:border-border before:bg-popover before:will-change-transform before:content-['']",
      "data-[side=bottom]:-top-1.5",
      "data-[side=inline-end]:-inset-s-2.25 data-[side=inline-end]:-rotate-90",
      "data-[side=inline-start]:-inset-e-2.25 data-[side=inline-start]:rotate-90",
      "data-[side=left]:-right-2.25 data-[side=left]:rotate-90",
      "data-[side=right]:-left-2.25 data-[side=right]:-rotate-90",
      "data-[side=top]:-bottom-1.5 data-[side=top]:rotate-180",
    ],
  },
});

export { previewCard };
