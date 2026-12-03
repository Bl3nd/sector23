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
  DrawerIndentBackground,
  DrawerPopup,
  DrawerPortal,
  DrawerProvider,
  DrawerTitle,
  DrawerTrigger,
  DrawerViewport,
  DrawerIndent as Indent,
} from "@/registry/sector23/ui/drawer";

export function DrawerIndent() {
  const [portalContainer, setPortalContainer] = useState<HTMLDivElement | null>(null);

  return (
    <DrawerProvider>
      <div
        ref={setPortalContainer}
        className="relative w-full overflow-hidden rounded-2xl [--bleed:3rem]"
      >
        <DrawerIndentBackground className="bg-card" />
        <Indent className="min-h-80 border border-border">
          <div className="flex min-h-80 items-center justify-center">
            <Drawer modal={false}>
              <DrawerTrigger render={<Button variant="outline" />}>Open drawer</DrawerTrigger>
              <DrawerPortal container={portalContainer}>
                <DrawerBackdrop className="absolute" />
                <DrawerViewport className="absolute">
                  <DrawerPopup>
                    <div className="mx-auto mb-4 h-1 w-12 bg-border" />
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
        </Indent>
      </div>
    </DrawerProvider>
  );
}
