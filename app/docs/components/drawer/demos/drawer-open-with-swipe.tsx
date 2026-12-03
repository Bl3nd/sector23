"use client";

import { useState } from "react";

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
  DrawerSwipeArea,
  DrawerTitle,
  DrawerViewport,
} from "@/registry/sector23/ui/drawer";

export function DrawerOpenWithSwipe() {
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(null);

  return (
    <div
      ref={setPortalContainer}
      className="relative min-h-80 w-full overflow-hidden rounded-lg border border-border bg-card text-card-foreground"
    >
      <Drawer swipeDirection="right" modal={false}>
        <DrawerSwipeArea className="inset-y-0 right-0 z-1 w-10 border-l-2 border-dashed border-border bg-muted">
          <span className="pointer-events-none absolute top-1/2 right-0 z-0 mr-2 origin-center -translate-y-1/2 -rotate-90 text-xs font-bold tracking-tight whitespace-nowrap text-muted-foreground uppercase">
            Swipe here to open
          </span>
        </DrawerSwipeArea>
        <div className="flex min-h-80 flex-col items-center justify-center gap-3 p-4 text-center">
          <p className="pr-12 text-center text-sm text-muted-foreground">
            This drawer is opened by swiping from the right side of the screen.
          </p>
        </div>
        <DrawerPortal container={portalContainer}>
          <DrawerBackdrop className="absolute" />
          <DrawerViewport className="absolute z-20">
            <DrawerPopup>
              <DrawerContent>
                <DrawerHeader>
                  <DrawerTitle>Drawer</DrawerTitle>
                  <DrawerDescription>
                    A drawer is a panel that slides in from the side of the screen. It can be
                    dismissed by swiping, clicking the close button, or by tapping outside the
                    drawer.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerFooter>
                  <DrawerClose render={<Button variant="outline" />}>Close</DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </DrawerPopup>
          </DrawerViewport>
        </DrawerPortal>
      </Drawer>
    </div>
  );
}
