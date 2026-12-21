import type { VariantProps } from "tailwind-variants";

import { tv } from "tailwind-variants";

const drawer = tv({
  slots: {
    indentBackground: "absolute inset-0",
    indent: [
      "relative origin-[center_top] transform-[scale(1)_translateY(0)] bg-muted p-4 text-muted-foreground will-change-transform",
      "[--indent-radius:calc(1rem*(1-var(--drawer-swipe-progress)))] [--indent-transition:calc(1-clamp(0,calc(var(--drawer-swipe-progress)*100000),1))]",
      "[transition:transform_calc(200ms*var(--indent-transition))_var(--ease-emphasized),border-radius_calc(100ms*var(--indent-transition))_var(--ease-emphasized)]",
      "data-active:transform-[scale(calc(0.98+(0.02*var(--drawer-swipe-progress))))_translateY(calc(0.5rem*(1-var(--drawer-swipe-progress))))] data-active:rounded-tl-(--indent-radius) data-active:rounded-tr-(--indent-radius)",
      "motion-reduce:transition-none",
    ],
    trigger: "",
    swipeArea: "absolute data-disabled:opacity-50",
    portal: "",
    backdrop: [
      "fixed inset-0 min-h-dvh bg-black opacity-[calc(var(--backdrop-opacity)*(1-var(--drawer-swipe-progress)))] transition-opacity duration-200 ease-emphasized motion-reduce:duration-0",
      "[--backdrop-opacity:0.2] [--bleed:3rem]",
      "data-ending-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*100ms)]",
      "data-starting-style:opacity-0",
      "data-swiping:duration-0",
      "supports-[-webkit-touch-callout:none]:absolute",
      "dark:[--backdrop-opacity:0.5]",
    ],
    viewport: [
      "fixed inset-0 flex p-(--viewport-padding)",
      "[--viewport-padding:0rem]",
      "has-data-[swipe-direction=down]:items-end",
      "has-data-[swipe-direction=down]:after:bottom-0",
      "has-data-[swipe-direction=left]:justify-start",
      "has-data-[swipe-direction=right]:justify-end",
      "has-data-[swipe-direction=up]:items-start",
      "has-[[data-swipe-direction=down],[data-swipe-direction=up]]:justify-center",
      "has-[[data-swipe-direction=down],[data-swipe-direction=up]]:after:inset-x-0",
      "has-[[data-swipe-direction=left],[data-swipe-direction=right]]:items-stretch",
      "supports-[-webkit-touch-callout:none]:not-has-[[data-swipe-direction=down],[data-swipe-direction=up]]:[--viewport-padding:0.75rem]",
    ],
    popup: [
      "group/popup relative touch-auto border-border bg-sidebar text-sidebar-foreground shadow-lg transition-[transform,height,opacity] duration-200 ease-emphasized outline-none",
      "[--bleed:3rem] [--height:max(0px,calc(var(--drawer-frontmost-height,var(--drawer-height))-var(--bleed)))] [--peek:1rem] [--popup-padding:1.5rem] [--scale-base:calc(max(0,1-(var(--nested-drawers)*var(--stack-step))))] [--scale:clamp(0,calc(var(--scale-base)+(var(--stack-step)*var(--stack-progress))),1)] [--shrink:calc(1-var(--scale))] [--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)] [--stack-step:0.05] [--translate-offset:2px] [--width:min(20rem,calc(100vw-3rem))]",
      "after:pointer-events-none after:absolute after:bg-transparent after:transition-[background-color] after:duration-200 after:ease-emphasized after:content-['']",
      "data-ending-style:opacity-[0.9999]",
      "data-ending-style:data-nested-drawer-swiping:duration-[calc(var(--drawer-swipe-strength)*100ms)]",
      "data-nested-drawer-open:overflow-hidden data-nested-drawer-open:border",
      "data-nested-drawer-open:after:bg-black/5",
      "data-nested-drawer-swiping:duration-0",
      "data-swiping:duration-0 data-swiping:select-none",
      "data-[swipe-direction=down]:origin-[50%_calc(100%-var(--bleed))] data-[swipe-direction=down]:transform-[translateY(calc(var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--shrink)*var(--height))))_scale(var(--scale))] data-[swipe-direction=down]:rounded-t-lg data-[swipe-direction=down]:border-t data-[swipe-direction=down]:pt-(--popup-padding)",
      "data-[swipe-direction=down]:data-starting-style:transform-[translateY(calc(100%-var(--bleed)+var(--translate-offset)))]",
      "data-[swipe-direction=left]:-ml-(--bleed) data-[swipe-direction=left]:origin-[var(--bleed)_50%] data-[swipe-direction=left]:transform-[translateX(calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--shrink)*var(--width))))_scaleX(var(--scale))] data-[swipe-direction=left]:rounded-r-lg data-[swipe-direction=left]:border-r data-[swipe-direction=left]:p-(--popup-padding) data-[swipe-direction=left]:pl-[calc(var(--popup-padding)+var(--bleed))]",
      "data-[swipe-direction=left]:data-ending-style:transform-[translateX(calc(-100%-var(--bleed)+var(--viewport-padding)+var(--translate-offset)))]",
      "data-[swipe-direction=left]:data-starting-style:transform-[translateX(calc(-100%-var(--bleed)+var(--viewport-padding)+var(--translate-offset)))]",
      "data-[swipe-direction=right]:-mr-(--bleed) data-[swipe-direction=right]:origin-[calc(100%-var(--bleed))_50%] data-[swipe-direction=right]:transform-[translateX(calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--shrink)*var(--width))))_scaleX(var(--scale))] data-[swipe-direction=right]:rounded-l-lg data-[swipe-direction=right]:border-l data-[swipe-direction=right]:p-(--popup-padding) data-[swipe-direction=right]:pr-[calc(var(--popup-padding)+var(--bleed))]",
      "data-[swipe-direction=right]:data-ending-style:transform-[translateX(calc(100%-var(--bleed)+var(--viewport-padding)+var(--translate-offset)))]",
      "data-[swipe-direction=right]:data-starting-style:transform-[translateX(calc(100%-var(--bleed)+var(--viewport-padding)+var(--translate-offset)))]",
      "data-[swipe-direction=up]:-mt-(--bleed) data-[swipe-direction=up]:origin-[50%_var(--bleed)] data-[swipe-direction=up]:transform-[translateY(calc(var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--shrink)*var(--height))))_scale(var(--scale))]  data-[swipe-direction=up]:rounded-b-lg data-[swipe-direction=up]:border-b data-[swipe-direction=up]:pt-[calc(var(--popup-padding)+env(safe-area-inset-top,0px)+var(--bleed))] data-[swipe-direction=up]:pb-(--popup-padding)",
      "data-[swipe-direction=up]:data-ending-style:transform-[translateY(calc(-100%-var(--bleed)+var(--translate-offset)))]",
      "data-[swipe-direction=up]:data-starting-style:transform-[translateY(calc(-100%-var(--bleed)+var(--translate-offset)))]",
      "supports-[-webkit-touch-callout:none]:rounded-lg supports-[-webkit-touch-callout:none]:border",
      "supports-[-webkit-touch-callout:none]:[--bleed:0rem]",
      "motion-safe:data-ending-style:duration-[calc(var(--drawer-swipe-strength)*100ms)]",
      "motion-safe:data-ending-style:data-swiping:duration-[calc(var(--drawer-swipe-strength)*100ms)]",
      "motion-reduce:duration-0",
      "[[data-swipe-direction=down],[data-swipe-direction=up]]:h-(--drawer-height,auto) [[data-swipe-direction=down],[data-swipe-direction=up]]:w-full",
      "[[data-swipe-direction=down],[data-swipe-direction=up]]:data-nested-drawer-open:h-[calc(var(--height)+var(--bleed))]",
      "[[data-swipe-direction=left],[data-swipe-direction=right]]:h-full [[data-swipe-direction=left],[data-swipe-direction=right]]:w-[calc(20rem+var(--bleed))] [[data-swipe-direction=left],[data-swipe-direction=right]]:max-w-[calc(100vw-3rem+var(--bleed))]",
    ],
    content: "mx-auto flex h-full w-full max-w-lg flex-col gap-3",
    header: "grid grid-cols-[1fr_auto] items-center gap-y-1",
    title: "text-sm leading-tight font-medium",
    description: "col-span-full text-sm leading-tight text-muted-foreground",
    footer: "flex flex-row justify-end gap-2",
    close: [
      "in-data-[slot=drawer-header]:col-start-2 in-data-[slot=drawer-header]:row-start-1 in-data-[slot=drawer-header]:size-4! in-data-[slot=drawer-header]:p-0.5!",
      "in-data-[slot=drawer-header]:active:scale-100!",
      "in-data-[slot=drawer-header]:[&_svg]:size-3!",
    ],
  },
  variants: {
    snap: {
      false: {
        viewport: "",
        popup: [
          "after:inset-0",
          "data-[swipe-direction=down]:-mb-(--bleed) data-[swipe-direction=down]:pb-[calc(var(--popup-padding)+env(safe-area-inset-bottom,0px)+var(--bleed))]",
          "data-[swipe-direction=down]:data-ending-style:transform-[translateY(calc(100%-var(--bleed)+var(--translate-offset)))]",
          "[[data-swipe-direction=down],[data-swipe-direction=up]]:max-h-[calc(80dvh+var(--bleed))] [[data-swipe-direction=down],[data-swipe-direction=up]]:px-(--popup-padding)",
        ],
      },
      true: {
        viewport: [
          "[--bleed:3rem]",
          "after:pointer-events-none after:fixed after:h-(--bleed) after:bg-sidebar after:content-['']",
          "data-closed:after:opacity-0",
        ],
        popup: [
          "z-1 flex min-h-0 touch-none flex-col overflow-visible",
          "data-[swipe-direction=down]:max-h-[calc(100dvh-var(--top-margin))] data-[swipe-direction=down]:transform-[translateY(calc(var(--drawer-snap-point-offset)+var(--drawer-swipe-movement-y)))] data-[swipe-direction=down]:pt-0 data-[swipe-direction=down]:pb-[max(0px,calc(var(--drawer-snap-point-offset)+var(--drawer-swipe-movement-y)))]",
          "data-[swipe-direction=down]:after:inset-x-0 data-[swipe-direction=down]:after:top-full data-[swipe-direction=down]:after:h-(--bleed)",
          "data-[swipe-direction=down]:data-ending-style:transform-[translateY(calc(100%+var(--translate-offset)))] data-[swipe-direction=down]:data-ending-style:pb-0",
          "data-[swipe-direction=down]:data-starting-style:pb-0",
        ],
      },
    },
  },
  defaultVariants: {
    snap: false,
  },
});

type DrawerVariantProps = VariantProps<typeof drawer>;

export { drawer };
export type { DrawerVariantProps };
