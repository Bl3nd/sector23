import { tv } from "tailwind-variants";

const tooltip = tv({
  slots: {
    trigger: "",
    portal: "",
    positioner: [
      "has-data-[slot=tooltip-viewport]:h-(--positioner-height) has-data-[slot=tooltip-viewport]:w-(--positioner-width) has-data-[slot=tooltip-viewport]:max-w-(--available-width) has-data-[slot=tooltip-viewport]:transition-[top,left,right,bottom,transform] has-data-[slot=tooltip-viewport]:duration-150 has-data-[slot=tooltip-viewport]:ease-emphasized",
      "data-instant:duration-0",
    ],
    popup: [
      "relative h-(--popup-height,auto) w-(--popup-width,auto) origin-(--transform-origin) rounded-lg border border-border bg-popover text-sm font-normal text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 ease-emphasized",
      "not-has-data-[slot=tooltip-viewport]:px-2 not-has-data-[slot=tooltip-viewport]:py-1",
      "has-data-[slot=tooltip-viewport]:transition-[width,height,opacity,scale]",
      "data-ending-style:opacity-0",
      "data-instant:duration-0",
      "data-starting-style:opacity-0",
      "motion-safe:data-ending-style:scale-95",
      "motion-safe:data-starting-style:scale-95",
    ],
    arrow: [
      "relative block h-1.5 w-3 overflow-clip transition-[left] duration-150 ease-emphasized",
      "before:absolute before:bottom-0 before:left-1/2 before:h-[calc(6px*sqrt(2))] before:w-[calc(6px*sqrt(2))] before:transform-[translate(-50%,50%)_rotate(45deg)] before:border before:border-border before:bg-popover before:will-change-transform before:content-['']",
      "data-instant:duration-0",
      "data-[side=bottom]:-top-1.5",
      "data-[side=inline-end]:-inset-s-2.25 data-[side=inline-end]:-rotate-90",
      "data-[side=inline-start]:-inset-e-2.25 data-[side=inline-start]:rotate-90",
      "data-[side=left]:-right-2.25 data-[side=left]:rotate-90",
      "data-[side=right]:-left-2.25 data-[side=right]:-rotate-90",
      "data-[side=top]:-bottom-1.5 data-[side=top]:rotate-180",
    ],
    viewport: [
      "relative size-full overflow-clip px-(--viewport-inline-padding) py-1",
      "[--viewport-inline-padding:0.5rem]",
      "data-instant:duration-0",
      "data-[activation-direction~=down]:[&_[data-current][data-starting-style]]:opacity-0",
      "data-[activation-direction~=left]:[&_[data-current][data-starting-style]]:opacity-0",
      "data-[activation-direction~=right]:[&_[data-current][data-starting-style]]:opacity-0",
      "data-[activation-direction~=up]:[&_[data-current][data-starting-style]]:opacity-0",
      "motion-safe:data-[activation-direction~=down]:[&_[data-current][data-starting-style]]:-translate-y-1/2",
      "motion-safe:data-[activation-direction~=left]:[&_[data-current][data-starting-style]]:-translate-x-1/2",
      "motion-safe:data-[activation-direction~=right]:[&_[data-current][data-starting-style]]:translate-x-1/2",
      "motion-safe:data-[activation-direction~=up]:[&_[data-current][data-starting-style]]:translate-y-1/2",
      "data-[activation-direction~=down]:[&_[data-previous][data-ending-style]]:opacity-0",
      "data-[activation-direction~=left]:[&_[data-previous][data-ending-style]]:opacity-0",
      "data-[activation-direction~=right]:[&_[data-previous][data-ending-style]]:opacity-0",
      "data-[activation-direction~=up]:[&_[data-previous][data-ending-style]]:opacity-0",
      "motion-safe:data-[activation-direction~=down]:[&_[data-previous][data-ending-style]]:translate-y-1/2",
      "motion-safe:data-[activation-direction~=left]:[&_[data-previous][data-ending-style]]:translate-x-1/2",
      "motion-safe:data-[activation-direction~=right]:[&_[data-previous][data-ending-style]]:-translate-x-1/2",
      "motion-safe:data-[activation-direction~=up]:[&_[data-previous][data-ending-style]]:-translate-y-1/2",
      "**:[[data-current],[data-previous]]:w-[calc(var(--popup-width)-2*var(--viewport-inline-padding))] **:[[data-current],[data-previous]]:translate-x-0 **:[[data-current],[data-previous]]:opacity-100 **:[[data-current],[data-previous]]:transition-[translate,opacity] **:[[data-current],[data-previous]]:duration-[200ms,150ms] **:[[data-current],[data-previous]]:ease-emphasized",
      "[[data-instant]_&_[data-current]]:duration-0",
      "[[data-instant]_&_[data-previous]]:duration-0",
    ],
  },
});

export { tooltip };
