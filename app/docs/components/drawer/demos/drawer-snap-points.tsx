import type { CSSProperties } from "react";

import { PanelBottom } from "lucide-react";

import { Button } from "@/registry/sector23/ui/button";
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
} from "@/registry/sector23/ui/drawer";
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/registry/sector23/ui/scroll-area";

const TOP_MARGIN_REM = 1;
const VISIBLE_SNAP_POINTS_REM = [30];

function toViewportSnapPoint(heightRem: number) {
  return `${heightRem + TOP_MARGIN_REM}rem`;
}

const snapPoints = [...VISIBLE_SNAP_POINTS_REM.map(toViewportSnapPoint), 1];

export function DrawerSnapPoints() {
  return (
    <Drawer snapPoints={snapPoints}>
      <DrawerTrigger render={<Button variant="outline" size="icon-medium" />}>
        <PanelBottom />
      </DrawerTrigger>
      <DrawerPortal>
        <DrawerBackdrop />
        <DrawerViewport>
          <DrawerPopup style={{ "--top-margin": `${TOP_MARGIN_REM}rem` } as CSSProperties}>
            <DrawerHeader className="flex shrink-0 touch-none flex-col gap-0 border-b border-border px-6 pt-3.5 pb-4 select-none">
              <div className="mx-auto mb-2.5 h-1 w-12 shrink-0 bg-border" />
              <DrawerTitle>Drawer</DrawerTitle>
            </DrawerHeader>
            <DrawerContent className="min-h-0 max-w-full flex-1">
              <ScrollArea className="flex min-h-0 flex-1 flex-col">
                <ScrollAreaViewport className="h-auto min-h-0 flex-1 touch-auto overscroll-contain border-0">
                  <ScrollAreaContent className="px-6 pt-4 pb-[calc(var(--popup-padding)+env(safe-area-inset-bottom,0px))]">
                    <div className="mx-auto flex w-full max-w-96 flex-col gap-3">
                      <DrawerDescription>
                        A drawer is a panel that slides in from the side of the screen. It can be
                        dismissed by swiping, clicking the close button, or by tapping outside the
                        drawer.
                      </DrawerDescription>
                      <div className="grid gap-3" aria-hidden>
                        {Array.from({ length: 20 }, (_, index) => (
                          <div key={index} className="h-12 bg-muted" />
                        ))}
                      </div>
                      <DrawerFooter>
                        <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
                      </DrawerFooter>
                    </div>
                  </ScrollAreaContent>
                </ScrollAreaViewport>
                <ScrollAreaScrollbar>
                  <ScrollAreaThumb />
                </ScrollAreaScrollbar>
              </ScrollArea>
            </DrawerContent>
          </DrawerPopup>
        </DrawerViewport>
      </DrawerPortal>
    </Drawer>
  );
}
