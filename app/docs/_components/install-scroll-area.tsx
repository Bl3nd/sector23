"use client";

import type { ReactNode } from "react";

import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/registry/sector23/ui/scroll-area";

const SCROLL_HEIGHT = "max-h-[min(24rem,60svh)]";

export function InstallScrollArea({ children }: { children: ReactNode }) {
  return (
    <ScrollArea className={SCROLL_HEIGHT} gradient>
      <ScrollAreaViewport className={`h-auto ${SCROLL_HEIGHT} rounded-none border-0`}>
        <ScrollAreaContent className="gap-0 p-0">{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar className="my-2">
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
      <ScrollAreaScrollbar orientation="horizontal" className="my-2">
        <ScrollAreaThumb />
      </ScrollAreaScrollbar>
      <ScrollAreaCorner />
    </ScrollArea>
  );
}
